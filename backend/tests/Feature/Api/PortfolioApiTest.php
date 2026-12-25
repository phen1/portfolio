<?php

namespace Tests\Feature\Api;

use App\Models\Certification;
use App\Models\Profile;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\ProjectImage;
use App\Models\Skill;
use App\Models\Testimonial;
use Database\Seeders\PortfolioContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PortfolioApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(PortfolioContentSeeder::class);
    }

    public function test_all_public_read_endpoints_return_valid_json_structures(): void
    {
        $this->getJson('/api/v1/profile')
            ->assertOk()
            ->assertJsonStructure([
                'data' => ['id', 'full_name', 'headline', 'years_of_experience_label', 'is_available'],
            ])
            ->assertJsonPath('data.headline', 'PHP Backend Developer');

        $this->getJson('/api/v1/site-settings')
            ->assertOk()
            ->assertJsonStructure([
                'data' => ['id', 'site_name', 'enable_3d_effects', 'maintenance_mode'],
            ]);

        $this->getJson('/api/v1/hero')
            ->assertOk()
            ->assertJsonStructure([
                'data' => ['id', 'title', 'highlighted_title', 'primary_cta_label', 'three_d_mode'],
            ]);

        $this->getJson('/api/v1/about')
            ->assertOk()
            ->assertJsonStructure([
                'data' => ['id', 'section_title', 'biography', 'strengths', 'technical_interests'],
            ]);

        $this->getJson('/api/v1/skills')
            ->assertOk()
            ->assertJsonStructure([
                'data' => [['id', 'name', 'slug', 'category', 'category_label']],
                'meta' => ['total', 'categories'],
            ]);

        $this->getJson('/api/v1/experiences')
            ->assertOk()
            ->assertJsonStructure([
                'data' => [['id', 'company_name', 'job_title', 'period_label', 'responsibilities', 'technologies']],
                'meta' => ['total'],
            ]);

        $this->getJson('/api/v1/projects')
            ->assertOk()
            ->assertJsonStructure([
                'data' => [['id', 'title', 'slug', 'short_description', 'categories', 'images', 'technologies']],
                'meta' => ['current_page', 'last_page', 'per_page', 'total'],
            ]);

        $this->getJson('/api/v1/project-categories')
            ->assertOk()
            ->assertJsonStructure([
                'data' => [['id', 'name', 'slug', 'projects_count']],
            ]);

        $this->getJson('/api/v1/services')
            ->assertOk()
            ->assertJsonCount(6, 'data');

        $this->getJson('/api/v1/educations')
            ->assertOk()
            ->assertJsonStructure(['data', 'meta']);

        $this->getJson('/api/v1/certifications')
            ->assertOk()
            ->assertJsonCount(0, 'data');

        // Fake testimonials are intentionally never seeded
        $this->getJson('/api/v1/testimonials')
            ->assertOk()
            ->assertJsonCount(0, 'data');

        $this->getJson('/api/v1/social-links')
            ->assertOk()
            ->assertJsonStructure(['data' => [['id', 'platform', 'label', 'url']]]);

        $this->getJson('/api/v1/seo/home')
            ->assertOk()
            ->assertJsonPath('data.page_key', 'home');
    }

    public function test_projects_filtering_pagination_and_detail_endpoint(): void
    {
        $response = $this->getJson('/api/v1/projects?category=hrm-systems&per_page=5');
        $response->assertOk()
            ->assertJsonPath('meta.total', 1)
            ->assertJsonPath('data.0.slug', 'hr-management-system');

        $detail = $this->getJson('/api/v1/projects/hr-management-system');
        $detail->assertOk()
            ->assertJsonPath('data.slug', 'hr-management-system')
            ->assertJsonStructure([
                'data' => ['id', 'title', 'slug', 'full_description', 'categories', 'images', 'seo'],
            ]);
    }

    public function test_unpublished_projects_are_hidden_from_listing_and_detail_endpoints(): void
    {
        $draft = Project::factory()->draft()->create([
            'title' => 'Internal Draft Platform',
            'slug' => 'internal-draft-platform',
        ]);

        $listResponse = $this->getJson('/api/v1/projects');
        $listResponse->assertOk();
        $slugs = collect($listResponse->json('data'))->pluck('slug')->all();
        $this->assertNotContains($draft->slug, $slugs);

        $this->getJson('/api/v1/projects/'.$draft->slug)
            ->assertNotFound()
            ->assertJsonPath('message', 'Project not found.');

        // Publishing makes it immediately accessible after automatic cache invalidation
        $draft->update([
            'status' => Project::STATUS_PUBLISHED,
            'published_at' => now(),
        ]);

        $this->getJson('/api/v1/projects/'.$draft->slug)
            ->assertOk()
            ->assertJsonPath('data.title', 'Internal Draft Platform');

        // Unpublishing immediately removes public access again
        $draft->update(['status' => Project::STATUS_DRAFT]);

        $this->getJson('/api/v1/projects/'.$draft->slug)->assertNotFound();
    }

    public function test_dynamic_content_updates_immediately_invalidate_cache(): void
    {
        $this->getJson('/api/v1/profile')
            ->assertOk()
            ->assertJsonPath('data.headline', 'PHP Backend Developer');

        $profile = Profile::query()->firstOrFail();
        $profile->update(['headline' => 'Principal PHP & Laravel Architect']);

        $this->getJson('/api/v1/profile')
            ->assertOk()
            ->assertJsonPath('data.headline', 'Principal PHP & Laravel Architect');
    }

    public function test_skills_filter_and_real_testimonials_and_certifications_appear_when_published(): void
    {
        $this->getJson('/api/v1/skills?category=database')
            ->assertOk()
            ->assertJsonFragment(['name' => 'MySQL'])
            ->assertJsonFragment(['name' => 'Redis']);

        Testimonial::factory()->create([
            'author_name' => 'Engineering Manager',
            'author_title' => 'Engineering Lead',
            'is_published' => true,
        ]);

        Testimonial::factory()->create([
            'author_name' => 'Hidden Draft',
            'is_published' => false,
        ]);

        $this->getJson('/api/v1/testimonials')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.author_name', 'Engineering Manager');

        Certification::query()->create([
            'title' => 'Verified Cloud Cert',
            'issuer' => 'Cert Authority',
            'is_published' => true,
            'display_order' => 1,
        ]);

        $this->getJson('/api/v1/certifications')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'Verified Cloud Cert');
    }

    public function test_project_relationships_and_images_cascade_integrity(): void
    {
        $category = ProjectCategory::factory()->create(['name' => 'API Systems', 'slug' => 'api-systems']);
        $project = Project::factory()->create(['slug' => 'api-gateway-core', 'status' => Project::STATUS_PUBLISHED]);
        $project->categories()->attach($category->id);

        ProjectImage::query()->create([
            'project_id' => $project->id,
            'image_path' => 'projects/gallery/sample.png',
            'caption' => 'Gateway Metrics',
            'alt_text' => 'Gateway screenshot',
            'display_order' => 1,
        ]);

        $this->getJson('/api/v1/projects/api-gateway-core')
            ->assertOk()
            ->assertJsonPath('data.categories.0.slug', 'api-systems')
            ->assertJsonPath('data.images.0.caption', 'Gateway Metrics');

        $skill = Skill::factory()->create(['category' => 'backend', 'is_published' => false]);
        $skillsPayload = $this->getJson('/api/v1/skills')->assertOk()->json('data');
        $this->assertNotContains($skill->slug, collect($skillsPayload)->pluck('slug')->all());
    }
}
