<?php

namespace App\Filament\Resources;

use App\Filament\Resources\HeroSectionResource\Pages;
use App\Models\HeroSection;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\ColorPicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\ColorColumn;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use UnitEnum;

class HeroSectionResource extends Resource
{
    protected static ?string $model = HeroSection::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-sparkles';

    protected static string|UnitEnum|null $navigationGroup = 'Identity & Settings';

    protected static ?string $navigationLabel = 'Hero Section';

    protected static ?int $navigationSort = 3;

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Hero Typography & Narrative')
                ->columns(2)
                ->schema([
                    TextInput::make('eyebrow_text')->maxLength(255)->columnSpanFull(),
                    TextInput::make('title')->required()->maxLength(255),
                    TextInput::make('highlighted_title')->maxLength(255),
                    TextInput::make('subtitle')->maxLength(255)->columnSpanFull(),
                    Textarea::make('description')->rows(4)->columnSpanFull(),
                ]),

            Section::make('Call-to-Action Buttons')
                ->columns(2)
                ->schema([
                    TextInput::make('primary_cta_label')->required()->maxLength(80),
                    TextInput::make('primary_cta_url')->required()->maxLength(255),
                    TextInput::make('secondary_cta_label')->required()->maxLength(80),
                    TextInput::make('secondary_cta_url')->required()->maxLength(255),
                    Toggle::make('show_cv_button')->default(true),
                    TextInput::make('cv_button_label')->maxLength(80)->default('Download CV'),
                    Toggle::make('show_social_links')->default(true),
                ]),

            Section::make('3D Visual & Status Settings')
                ->columns(3)
                ->schema([
                    Select::make('three_d_mode')
                        ->label('3D Scene Mode')
                        ->options(HeroSection::THREE_D_MODES)
                        ->required()
                        ->default('architectural_core'),
                    ColorPicker::make('accent_color')->default('#38BDF8'),
                    Toggle::make('is_active')->label('Active Hero')->default(true),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title')->searchable()->weight('semibold'),
                TextColumn::make('highlighted_title'),
                TextColumn::make('three_d_mode')->badge(),
                ColorColumn::make('accent_color')->label('Accent'),
                IconColumn::make('is_active')->label('Active')->boolean(),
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
            'index' => Pages\ListHeroSections::route('/'),
            'create' => Pages\CreateHeroSection::route('/create'),
            'edit' => Pages\EditHeroSection::route('/{record}/edit'),
        ];
    }
}
