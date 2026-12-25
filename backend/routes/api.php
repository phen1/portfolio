<?php

use App\Http\Controllers\Api\V1\AboutSectionController;
use App\Http\Controllers\Api\V1\CertificationController;
use App\Http\Controllers\Api\V1\ContactMessageController;
use App\Http\Controllers\Api\V1\EducationController;
use App\Http\Controllers\Api\V1\ExperienceController;
use App\Http\Controllers\Api\V1\HeroSectionController;
use App\Http\Controllers\Api\V1\ProfileController;
use App\Http\Controllers\Api\V1\ProjectCategoryController;
use App\Http\Controllers\Api\V1\ProjectController;
use App\Http\Controllers\Api\V1\SeoSettingController;
use App\Http\Controllers\Api\V1\ServiceController;
use App\Http\Controllers\Api\V1\SiteSettingController;
use App\Http\Controllers\Api\V1\SkillController;
use App\Http\Controllers\Api\V1\SocialLinkController;
use App\Http\Controllers\Api\V1\TestimonialController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->middleware(['throttle:api-public'])->group(function (): void {
    Route::get('/profile', [ProfileController::class, 'show'])->name('api.v1.profile');
    Route::get('/site-settings', [SiteSettingController::class, 'show'])->name('api.v1.site-settings');
    Route::get('/hero', [HeroSectionController::class, 'show'])->name('api.v1.hero');
    Route::get('/about', [AboutSectionController::class, 'show'])->name('api.v1.about');
    Route::get('/skills', [SkillController::class, 'index'])->name('api.v1.skills');
    Route::get('/experiences', [ExperienceController::class, 'index'])->name('api.v1.experiences');
    Route::get('/projects', [ProjectController::class, 'index'])->name('api.v1.projects.index');
    Route::get('/projects/{slug}', [ProjectController::class, 'show'])->name('api.v1.projects.show');
    Route::get('/project-categories', [ProjectCategoryController::class, 'index'])->name('api.v1.project-categories');
    Route::get('/services', [ServiceController::class, 'index'])->name('api.v1.services');
    Route::get('/educations', [EducationController::class, 'index'])->name('api.v1.educations');
    Route::get('/certifications', [CertificationController::class, 'index'])->name('api.v1.certifications');
    Route::get('/testimonials', [TestimonialController::class, 'index'])->name('api.v1.testimonials');
    Route::get('/social-links', [SocialLinkController::class, 'index'])->name('api.v1.social-links');
    Route::get('/seo', [SeoSettingController::class, 'index'])->name('api.v1.seo.index');
    Route::get('/seo/{pageKey}', [SeoSettingController::class, 'show'])->name('api.v1.seo.show');

    Route::post('/contact', [ContactMessageController::class, 'store'])
        ->middleware(['throttle:contact-submission'])
        ->name('api.v1.contact.store');
});
