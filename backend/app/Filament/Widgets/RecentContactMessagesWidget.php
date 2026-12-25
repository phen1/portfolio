<?php

namespace App\Filament\Widgets;

use App\Filament\Resources\ContactMessageResource;
use App\Models\ContactMessage;
use Filament\Actions\Action;
use Filament\Notifications\Notification;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget;

class RecentContactMessagesWidget extends TableWidget
{
    protected static ?int $sort = 2;

    protected int|string|array $columnSpan = 'full';

    protected static ?string $heading = 'Recent Contact Submissions';

    public function table(Table $table): Table
    {
        return $table
            ->query(
                ContactMessage::query()->latest('created_at')->limit(8)
            )
            ->columns([
                TextColumn::make('name')
                    ->label('Sender')
                    ->searchable()
                    ->weight('semibold'),
                TextColumn::make('email')
                    ->searchable()
                    ->copyable(),
                TextColumn::make('subject')
                    ->limit(45),
                TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        ContactMessage::STATUS_UNREAD => 'warning',
                        ContactMessage::STATUS_READ => 'success',
                        ContactMessage::STATUS_ARCHIVED => 'gray',
                        default => 'gray',
                    }),
                TextColumn::make('created_at')
                    ->label('Received')
                    ->since()
                    ->sortable(),
            ])
            ->recordActions([
                Action::make('markRead')
                    ->label('Mark Read')
                    ->icon('heroicon-o-check')
                    ->color('success')
                    ->visible(fn (ContactMessage $record): bool => $record->status === ContactMessage::STATUS_UNREAD)
                    ->action(function (ContactMessage $record): void {
                        $record->markAsRead();
                        Notification::make()->title('Message marked as read')->success()->send();
                    }),
                Action::make('open')
                    ->label('Inspect')
                    ->icon('heroicon-o-eye')
                    ->url(fn (ContactMessage $record): string => ContactMessageResource::getUrl('view', ['record' => $record])),
            ])
            ->paginated(false);
    }
}
