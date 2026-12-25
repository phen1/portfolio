<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SiteSettingResource\Pages;
use App\Models\SiteSetting;
use BackedEnum;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use UnitEnum;

class SiteSettingResource extends Resource
{
    protected static ?string $model = SiteSetting::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-cog-6-tooth';

    protected static string|UnitEnum|null $navigationGroup = 'Identity & Settings';

    protected static ?string $navigationLabel = 'Site Settings';

    protected static ?int $navigationSort = 2;

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Brand & Global Identity')
                ->columns(2)
                ->schema([
                    TextInput::make('site_name')->required()->maxLength(255),
                    TextInput::make('site_tagline')->maxLength(255),
                    FileUpload::make('logo_path')->label('Site Logo')->disk('public')->directory('site/branding')->image()->maxSize(2048),
                    FileUpload::make('favicon_path')->label('Favicon')->disk('public')->directory('site/branding')->image()->maxSize(1024),
                    TextInput::make('copyright_name')->maxLength(160),
                    Textarea::make('footer_description')->rows(3)->columnSpanFull(),
                ]),

            Section::make('Public Contact Information')
                ->columns(3)
                ->schema([
                    TextInput::make('contact_email')->email()->maxLength(255),
                    TextInput::make('contact_phone')->tel()->maxLength(60),
                    TextInput::make('contact_location')->maxLength(255),
                ]),

            Section::make('Experience & Visibility Controls')
                ->columns(3)
                ->schema([
                    Toggle::make('enable_3d_effects')->label('Enable Interactive 3D Visuals')->default(true),
                    Toggle::make('show_education')->label('Show Education Section')->default(true),
                    Toggle::make('show_certifications')->label('Show Certifications Section')->default(true),
                    Toggle::make('show_testimonials')->label('Show Testimonials Section')->default(true),
                    Toggle::make('maintenance_mode')->label('Maintenance Mode')->default(false),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('site_name')->searchable()->weight('semibold'),
                TextColumn::make('contact_email')->label('Email'),
                IconColumn::make('enable_3d_effects')->label('3D Enabled')->boolean(),
                IconColumn::make('maintenance_mode')->label('Maintenance')->boolean(),
                TextColumn::make('updated_at')->since()->sortable(),
            ])
            ->recordActions([
                EditAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListSiteSettings::route('/'),
            'create' => Pages\CreateSiteSetting::route('/create'),
            'edit' => Pages\EditSiteSetting::route('/{record}/edit'),
        ];
    }
}
