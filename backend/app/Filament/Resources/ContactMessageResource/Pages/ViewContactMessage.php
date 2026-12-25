<?php

namespace App\Filament\Resources\ContactMessageResource\Pages;

use App\Filament\Resources\ContactMessageResource;
use App\Models\ContactMessage;
use Filament\Actions\Action;
use Filament\Actions\DeleteAction;
use Filament\Notifications\Notification;
use Filament\Resources\Pages\ViewRecord;

class ViewContactMessage extends ViewRecord
{
    protected static string $resource = ContactMessageResource::class;

    protected function mutateFormDataBeforeFill(array $data): array
    {
        return $data;
    }

    public function mount(int|string $record): void
    {
        parent::mount($record);

        if ($this->record instanceof ContactMessage && $this->record->status === ContactMessage::STATUS_UNREAD) {
            $this->record->markAsRead();
        }
    }

    protected function getHeaderActions(): array
    {
        return [
            Action::make('markUnread')
                ->label('Mark Unread')
                ->icon('heroicon-o-envelope')
                ->color('warning')
                ->visible(fn (): bool => $this->record instanceof ContactMessage && $this->record->status !== ContactMessage::STATUS_UNREAD)
                ->action(function (): void {
                    if ($this->record instanceof ContactMessage) {
                        $this->record->markAsUnread();
                        Notification::make()->title('Marked as unread')->success()->send();
                    }
                }),
            Action::make('archive')
                ->label('Archive')
                ->icon('heroicon-o-archive-box')
                ->color('gray')
                ->visible(fn (): bool => $this->record instanceof ContactMessage && $this->record->status !== ContactMessage::STATUS_ARCHIVED)
                ->action(function (): void {
                    if ($this->record instanceof ContactMessage) {
                        $this->record->archive();
                        Notification::make()->title('Message archived')->success()->send();
                    }
                }),
            DeleteAction::make()->requiresConfirmation(),
        ];
    }
}
