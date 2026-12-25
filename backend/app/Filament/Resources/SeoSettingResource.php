<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SeoSettingResource\Pages;
use App\Models\SeoSetting;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use UnitEnum;

class SeoSettingResource extends Resource
{
    protected static ?string $model = SeoSetting::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-magnifying-glass-circle';

    protected static string|UnitEnum|null $navigationGroup = 'SEO & Discovery';

    protected static ?string $navigationLabel = 'SEO Settings';

    protected static ?int $navigationSort = 1;

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Search Engine Metadata')
                ->columns(2)
                ->schema([
                    Select::make('page_key')
                        ->options(SeoSetting::PAGE_KEYS)
                        ->required()
                        ->unique(ignoreRecord: true),
                    TextInput::make('robots')->default('index, follow')->required()->maxLength(60),
                    TextInput::make('meta_title')->required()->maxLength(255)->columnSpanFull(),
                    Textarea::make('meta_description')->required()->rows(3)->columnSpanFull(),
                    Textarea::make('meta_keywords')->rows(2)->columnSpanFull(),
                    TextInput::make('canonical_url')->url()->maxLength(255)->columnSpanFull(),
                ]),

            Section::make('Open Graph & Social Sharing')
                ->columns(2)
                ->schema([
                    TextInput::make('og_title')->maxLength(255),
                    Select::make('twitter_card')
                        ->options([
                            'summary_large_image' => 'Summary Large Image',
                            'summary' => 'Summary',
                        ])
                        ->default('summary_large_image')
                        ->required(),
                    Textarea::make('og_description')->rows(2)->columnSpanFull(),
                    FileUpload::make('og_image_path')
                        ->label('Open Graph Social Image')
                        ->disk('public')
                        ->directory('seo/og')
                        ->image()
                        ->imagePreviewHeight('180')
                        ->maxSize(4096)
                        ->columnSpanFull(),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('page_key')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => SeoSetting::PAGE_KEYS[$state] ?? $state)
                    ->sortable(),
                TextColumn::make('meta_title')->searchable()->limit(55)->weight('semibold'),
                TextColumn::make('robots')->badge()->color('gray'),
                TextColumn::make('updated_at')->since()->sortable(),
            ])
            ->recordActions([
                EditAction::make(),
                DeleteAction::make()->requiresConfirmation(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListSeoSettings::route('/'),
            'create' => Pages\CreateSeoSetting::route('/create'),
            'edit' => Pages\EditSeoSetting::route('/{record}/edit'),
        ];
    }
}
