<?php

namespace Tests\Feature\Filament;

use App\Filament\Resources\ProjectResource\Pages\CreateProject;
use App\Filament\Resources\ProjectResource\Pages\EditProject;
use App\Filament\Resources\SkillResource\Pages\CreateSkill;
use App\Models\ContactMessage;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\User;
use Database\Seeders\PortfolioContentSeeder;
use Filament\Facades\Filament;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Tests\TestCase;

class AdminCmsTest extends TestCase
{
    use RefreshDatabase;

    protected User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(PortfolioContentSeeder::class);

        $this->admin = User::factory()->create([
            'is_admin' => true,
        ]);
    }

    public function test_guest_is_redirected_to_admin_login(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
    }

    public function test_non_admin_user_cannot_access_filament_panel(): void
    {
        $regularUser = User::factory()->create([
            'is_admin' => false,
        ]);

        $this->actingAs($regularUser)
            ->get('/admin')
            ->assertForbidden();
    }

    public function test_admin_can_access_dashboard_and_all_sixteen_cms_resources(): void
    {
        $this->actingAs($this->admin);

        $paths = [
            '/admin',
            '/admin/profiles',
            '/admin/site-settings',
            '/admin/hero-sections',
            '/admin/about-sections',
            '/admin/skills',
            '/admin/experiences',
            '/admin/projects',
            '/admin/project-categories',
            '/admin/project-images',
            '/admin/services',
            '/admin/education',
            '/admin/certifications',
            '/admin/testimonials',
            '/admin/social-links',
            '/admin/contact-messages',
            '/admin/seo-settings',
        ];

        foreach ($paths as $path) {
            $this->get($path)->assertOk();
        }
    }

    public function test_admin_can_create_skill_and_project_via_filament_and_sync_to_api(): void
    {
        $this->actingAs($this->admin);
        Filament::setCurrentPanel(Filament::getPanel('admin'));

        Livewire::test(CreateSkill::class)
            ->fillForm([
                'name' => 'Kubernetes',
                'slug' => 'kubernetes',
                'category' => 'devops',
                'icon' => 'container',
                'proficiency_label' => 'Familiar',
                'proficiency_level' => 70,
                'display_order' => 10,
                'is_featured' => false,
                'is_published' => true,
            ])
            ->call('create')
            ->assertHasNoFormErrors();

        $this->getJson('/api/v1/skills?category=devops')
            ->assertOk()
            ->assertJsonFragment(['slug' => 'kubernetes']);

        $category = ProjectCategory::query()->firstOrFail();

        Livewire::test(CreateProject::class)
            ->fillForm([
                'title' => 'Real-Time Telemetry Gateway',
                'slug' => 'real-time-telemetry-gateway',
                'categories' => [$category->id],
                'short_description' => 'High-throughput telemetry ingestion backend.',
                'full_description' => '<p>Detailed backend architecture description.</p>',
                'technologies' => ['PHP', 'Laravel', 'Redis'],
                'status' => Project::STATUS_PUBLISHED,
                'is_featured' => true,
                'display_order' => 5,
            ])
            ->call('create')
            ->assertHasNoFormErrors();

        $this->getJson('/api/v1/projects/real-time-telemetry-gateway')
            ->assertOk()
            ->assertJsonPath('data.title', 'Real-Time Telemetry Gateway');

        $project = Project::query()->where('slug', 'real-time-telemetry-gateway')->firstOrFail();

        Livewire::test(EditProject::class, ['record' => $project->getRouteKey()])
            ->fillForm([
                'status' => Project::STATUS_DRAFT,
            ])
            ->call('save')
            ->assertHasNoFormErrors();

        $this->getJson('/api/v1/projects/real-time-telemetry-gateway')
            ->assertNotFound();
    }

    public function test_contact_message_status_transitions_work_in_admin(): void
    {
        $this->actingAs($this->admin);
        $message = ContactMessage::factory()->create(['status' => ContactMessage::STATUS_UNREAD]);

        $this->get('/admin/contact-messages/'.$message->id)->assertOk();

        $message->refresh();
        $this->assertSame(ContactMessage::STATUS_READ, $message->status);
        $this->assertNotNull($message->read_at);

        $message->archive();
        $this->assertSame(ContactMessage::STATUS_ARCHIVED, $message->fresh()->status);
    }
}
