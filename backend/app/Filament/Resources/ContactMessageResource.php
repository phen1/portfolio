<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ContactMessageResource\Pages;
use App\Models\ContactMessage;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Actions\BulkAction;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\ForceDeleteBulkAction;
use Filament\Actions\RestoreAction;
use Filament\Actions\RestoreBulkAction;
use Filament\Actions\ViewAction;
use Filament\Infolists\Components\TextEntry;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Filters\TrashedFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Collection;
use UnitEnum;

class ContactMessageResource extends Resource
{
    protected static ?string $model = ContactMessage::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-inbox';

    protected static string|UnitEnum|null $navigationGroup = 'Inbox';

    protected static ?string $navigationLabel = 'Contact Messages';

    protected static ?int $navigationSort = 1;

    public static function getNavigationBadge(): ?string
    {
        $unread = ContactMessage::query()->unread()->count();

        return $unread > 0 ? (string) $unread : null;
    }

    public static function getNavigationBadgeColor(): ?string
    {
        return 'warning';
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function infolist(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Inquiry Details')
                ->columns(2)
                ->schema([
                    TextEntry::make('name')->label('Sender Name')->weight('semibold'),
                    TextEntry::make('email')->copyable(),
                    TextEntry::make('subject')->columnSpanFull(),
                    TextEntry::make('status')
                        ->badge()
                        ->color(fn (string $state): string => match ($state) {
                            ContactMessage::STATUS_UNREAD => 'warning',
                            ContactMessage::STATUS_READ => 'success',
                            ContactMessage::STATUS_ARCHIVED => 'gray',
                            default => 'gray',
                        }),
                    TextEntry::make('created_at')->label('Submitted At')->dateTime(),
                    TextEntry::make('message')->columnSpanFull()->prose(),
                ]),

            Section::make('Submission Metadata')
                ->columns(2)
                ->collapsed()
                ->schema([
                    TextEntry::make('ip_address')->label('IP Address')->placeholder('—'),
                    TextEntry::make('read_at')->dateTime()->placeholder('Unread'),
                    TextEntry::make('archived_at')->dateTime()->placeholder('Not Archived'),
                    TextEntry::make('user_agent')->placeholder('—')->columnSpanFull(),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                TextColumn::make('name')->searchable()->sortable()->weight('semibold'),
                TextColumn::make('email')->searchable()->copyable(),
                TextColumn::make('subject')->searchable()->limit(45),
                TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        ContactMessage::STATUS_UNREAD => 'warning',
                        ContactMessage::STATUS_READ => 'success',
                        ContactMessage::STATUS_ARCHIVED => 'gray',
                        default => 'gray',
                    })
                    ->sortable(),
                TextColumn::make('created_at')->label('Received')->dateTime()->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')->options(ContactMessage::STATUSES),
                TrashedFilter::make(),
            ])
            ->recordActions([
                ViewAction::make(),
                Action::make('markRead')
                    ->label('Mark Read')
                    ->icon('heroicon-o-envelope-open')
                    ->color('success')
                    ->visible(fn (ContactMessage $record): bool => $record->status !== ContactMessage::STATUS_READ)
                    ->action(function (ContactMessage $record): void {
                        $record->markAsRead();
                        Notification::make()->title('Marked as read')->success()->send();
                    }),
                Action::make('archive')
                    ->label('Archive')
                    ->icon('heroicon-o-archive-box')
                    ->color('gray')
                    ->visible(fn (ContactMessage $record): bool => $record->status !== ContactMessage::STATUS_ARCHIVED)
                    ->action(function (ContactMessage $record): void {
                        $record->archive();
                        Notification::make()->title('Message archived')->success()->send();
                    }),
                DeleteAction::make()->requiresConfirmation(),
                RestoreAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    BulkAction::make('markSelectedRead')
                        ->label('Mark as Read')
                        ->icon('heroicon-o-envelope-open')
                        ->action(function (Collection $records): void {
                            $records->each(fn (ContactMessage $record) => $record->markAsRead());
                            Notification::make()->title('Selected messages marked as read')->success()->send();
                        }),
                    BulkAction::make('archiveSelected')
                        ->label('Archive Selected')
                        ->icon('heroicon-o-archive-box')
                        ->action(function (Collection $records): void {
                            $records->each(fn (ContactMessage $record) => $record->archive());
                            Notification::make()->title('Selected messages archived')->success()->send();
                        }),
                    DeleteBulkAction::make()->requiresConfirmation(),
                    RestoreBulkAction::make(),
                    ForceDeleteBulkAction::make()->requiresConfirmation(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListContactMessages::route('/'),
            'view' => Pages\ViewContactMessage::route('/{record}'),
        ];
    }
}
