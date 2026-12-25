<?php

namespace App\Observers;

use App\Models\AboutSection;
use App\Models\Certification;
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
use App\Support\PortfolioCache;
use Illuminate\Database\Eloquent\Model;

class PortfolioCacheObserver
{
    public function saved(Model $model): void
    {
        $this->flush($model);
    }

    public function deleted(Model $model): void
    {
        $this->flush($model);
    }

    public function restored(Model $model): void
    {
        $this->flush($model);
    }

    public function forceDeleted(Model $model): void
    {
        $this->flush($model);
    }

    protected function flush(Model $model): void
    {
        $groups = match ($model::class) {
            Profile::class => ['profile', 'hero', 'about'],
            SiteSetting::class => ['site_settings'],
            HeroSection::class => ['hero'],
            AboutSection::class => ['about'],
            Skill::class => ['skills'],
            Experience::class => ['experiences'],
            Project::class, ProjectImage::class, ProjectCategory::class => ['projects', 'project_categories'],
            Service::class => ['services'],
            Education::class => ['educations'],
            Certification::class => ['certifications'],
            Testimonial::class => ['testimonials'],
            SocialLink::class => ['social_links'],
            SeoSetting::class => ['seo'],
            default => [],
        };

        if ($groups !== []) {
            PortfolioCache::invalidate($groups);
        }
    }
}
