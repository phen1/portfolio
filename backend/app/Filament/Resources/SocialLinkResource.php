<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SocialLinkResource\Pages;
use App\Models\SocialLink;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Table;
use UnitEnum;

class SocialLinkResource extends Resource
{
    protected static ?string $model = SocialLink::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-share';

    protected static string|UnitEnum|null $navigationGroup = 'Identity & Settings';

    protected static ?string $navigationLabel = 'Social Links';

    protected static ?int $navigationSort = 5;

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Social Profile Link')
                ->columns(2)
                ->schema([
                    TextInput::make('platform')->required()->maxLength(60)->placeholder('github, linkedin, x, email'),
                    TextInput::make('label')->required()->maxLength(80)->placeholder('GitHub'),
                    TextInput::make('url')->required()->maxLength(255)->columnSpanFull()->placeholder('https://github.com/username or mailto:...'),
                    TextInput::make('icon')->maxLength(80)->placeholder('github, linkedin, twitter, mail, globe'),
                    TextInput::make('display_order')->numeric()->default(0)->required(),
                    Toggle::make('is_published')->label('Published')->default(true),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('display_order')
            ->reorderable('display_order')
            ->columns([
                TextColumn::make('label')->searchable()->sortable()->weight('semibold'),
                TextColumn::make('platform')->badge()->searchable(),
                TextColumn::make('url')->limit(45),
                ToggleColumn::make('is_published')->label('Published'),
                TextColumn::make('display_order')->label('Order')->sortable(),
            ])
            ->recordActions([
                EditAction::make(),
                DeleteAction::make()->requiresConfirmation(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make()->requiresConfirmation(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListSocialLinks::route('/'),
            'create' => Pages\CreateSocialLink::route('/create'),
            'edit' => Pages\EditSocialLink::route('/{record}/edit'),
        ];
    }
}
