<?php

namespace App\Filament\Widgets;

use App\Models\ContactMessage;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class PortfolioStatsOverview extends StatsOverviewWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        $totalProjects = Project::query()->count();
        $publishedProjects = Project::query()->published()->count();
        $totalSkills = Skill::query()->count();
        $totalExperiences = Experience::query()->count();
        $totalMessages = ContactMessage::query()->count();
        $unreadMessages = ContactMessage::query()->unread()->count();

        return [
            Stat::make('Total Projects', (string) $totalProjects)
                ->description('All portfolio case studies')
                ->descriptionIcon('heroicon-m-folder-open')
                ->color('primary'),

            Stat::make('Published Projects', (string) $publishedProjects)
                ->description($totalProjects > 0 ? ($totalProjects - $publishedProjects).' drafts' : 'Ready to publish')
                ->descriptionIcon('heroicon-m-check-badge')
                ->color('success'),

            Stat::make('Technical Skills', (string) $totalSkills)
                ->description('Across 6 skill categories')
                ->descriptionIcon('heroicon-m-cpu-chip')
                ->color('info'),

            Stat::make('Work Experiences', (string) $totalExperiences)
                ->description('Career timeline entries')
                ->descriptionIcon('heroicon-m-briefcase')
                ->color('gray'),

            Stat::make('Contact Messages', (string) $totalMessages)
                ->description('Total inquiries received')
                ->descriptionIcon('heroicon-m-envelope')
                ->color('primary'),

            Stat::make('Unread Messages', (string) $unreadMessages)
                ->description($unreadMessages > 0 ? 'Requires your attention' : 'Inbox all caught up')
                ->descriptionIcon('heroicon-m-bell-alert')
                ->color($unreadMessages > 0 ? 'warning' : 'success'),
        ];
    }
}
