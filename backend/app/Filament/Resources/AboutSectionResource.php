<?php

namespace App\Filament\Resources;

use App\Filament\Resources\AboutSectionResource\Pages;
use App\Models\AboutSection;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use UnitEnum;

class AboutSectionResource extends Resource
{
    protected static ?string $model = AboutSection::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-identification';

    protected static string|UnitEnum|null $navigationGroup = 'Identity & Settings';

    protected static ?string $navigationLabel = 'About';

    protected static ?int $navigationSort = 4;

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Editorial Biography')
                ->columns(2)
                ->schema([
                    TextInput::make('section_subtitle')->maxLength(120),
                    TextInput::make('section_title')->required()->maxLength(255),
                    RichEditor::make('biography')->required()->columnSpanFull(),
                    Textarea::make('career_background')->rows(3)->columnSpanFull(),
                    Textarea::make('development_philosophy')->rows(3),
                    Textarea::make('working_approach')->rows(3),
                ]),

            Section::make('Strengths & Technical Interests')
                ->schema([
                    Repeater::make('strengths')
                        ->schema([
                            TextInput::make('title')->required()->maxLength(160),
                            Textarea::make('description')->required()->rows(2),
                        ])
                        ->columns(2)
                        ->collapsible()
                        ->defaultItems(0),
                    TagsInput::make('technical_interests')
                        ->placeholder('Add a technical interest'),
                ]),

            Section::make('Media & Activation')
                ->columns(2)
                ->schema([
                    FileUpload::make('profile_image_path')
                        ->label('About Section Portrait')
                        ->disk('public')
                        ->directory('about/portraits')
                        ->image()
                        ->imagePreviewHeight('180')
                        ->maxSize(4096),
                    Toggle::make('is_active')->label('Active About Section')->default(true),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('profile_image_path')->label('Portrait')->disk('public')->circular(),
                TextColumn::make('section_title')->searchable()->weight('semibold'),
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
            'index' => Pages\ListAboutSections::route('/'),
            'create' => Pages\CreateAboutSection::route('/create'),
            'edit' => Pages\EditAboutSection::route('/{record}/edit'),
        ];
    }
}
