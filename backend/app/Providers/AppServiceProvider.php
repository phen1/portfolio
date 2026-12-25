<?php

namespace App\Providers;

use App\Models\AboutSection;
use App\Models\Certification;
use App\Models\ContactMessage;
use App\Models\Education;
use App\Models\Experience;
use App\Models\HeroSection;
use App\Models\Profile;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\ProjectImage;
use App\Models\SeoSetting;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Skill;
use App\Models\SocialLink;
use App\Models\Testimonial;
use App\Observers\PortfolioCacheObserver;
use App\Policies\AdminResourcePolicy;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Model::preventLazyLoading(! $this->app->isProduction());

        $cmsModels = [
            Profile::class,
            SiteSetting::class,
            HeroSection::class,
            AboutSection::class,
            Skill::class,
            Experience::class,
            Project::class,
            ProjectCategory::class,
            ProjectImage::class,
            Service::class,
            Education::class,
            Certification::class,
            Testimonial::class,
            SocialLink::class,
            SeoSetting::class,
        ];

        foreach ($cmsModels as $modelClass) {
            $modelClass::observe(PortfolioCacheObserver::class);
            Gate::policy($modelClass, AdminResourcePolicy::class);
        }

        Gate::policy(ContactMessage::class, AdminResourcePolicy::class);

        RateLimiter::for('api-public', function (Request $request): Limit {
            return Limit::perMinute(120)->by($request->ip());
        });

        RateLimiter::for('contact-submission', function (Request $request): Limit {
            return Limit::perMinute(5)->by($request->ip());
        });
    }
}
