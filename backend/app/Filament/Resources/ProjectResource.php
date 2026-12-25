<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProjectResource\Pages;
use App\Models\Project;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\ForceDeleteBulkAction;
use Filament\Actions\RestoreAction;
use Filament\Actions\RestoreBulkAction;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Filters\TrashedFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Str;
use UnitEnum;

class ProjectResource extends Resource
{
    protected static ?string $model = Project::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-folder-open';

    protected static string|UnitEnum|null $navigationGroup = 'Projects';

    protected static ?int $navigationSort = 1;

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()->with(['categories']);
    }

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Project Core Details')
                ->columns(2)
                ->schema([
                    TextInput::make('title')
                        ->required()
                        ->maxLength(255)
                        ->live(onBlur: true)
                        ->afterStateUpdated(fn (Set $set, ?string $state): mixed => $set('slug', Str::slug((string) $state))),
                    TextInput::make('slug')
                        ->required()
                        ->maxLength(255)
                        ->unique(ignoreRecord: true),
                    Select::make('categories')
                        ->relationship('categories', 'name')
                        ->multiple()
                        ->preload()
                        ->searchable(),
                    TextInput::make('role')->maxLength(160)->placeholder('PHP Backend Developer'),
                    TextInput::make('client_label')->maxLength(160)->placeholder('Optional client / domain label'),
                    TextInput::make('period_label')->maxLength(100)->placeholder('e.g. 2024'),
                    Textarea::make('short_description')->required()->rows(3)->columnSpanFull(),
                    RichEditor::make('full_description')->required()->columnSpanFull(),
                    Textarea::make('architecture_notes')->rows(3)->columnSpanFull(),
                ]),

            Section::make('Technologies & Links')
                ->columns(2)
                ->schema([
                    TagsInput::make('technologies')
                        ->placeholder('Add technology (e.g. Laravel, MySQL, Redis)')
                        ->columnSpanFull(),
                    TextInput::make('live_url')->label('Live Project URL')->url()->maxLength(255),
                    TextInput::make('github_url')->label('GitHub URL')->url()->maxLength(255),
                ]),

            Section::make('Main Thumbnail & Screenshot Gallery')
                ->schema([
                    FileUpload::make('thumbnail_path')
                        ->label('Main Thumbnail Image')
                        ->disk('public')
                        ->directory('projects/thumbnails')
                        ->image()
                        ->imagePreviewHeight('220')
                        ->maxSize(5120),
                    Repeater::make('images')
                        ->label('Project Screenshots')
                        ->relationship('images')
                        ->orderColumn('display_order')
                        ->schema([
                            FileUpload::make('image_path')
                                ->label('Screenshot')
                                ->disk('public')
                                ->directory('projects/gallery')
                                ->image()
                                ->imagePreviewHeight('150')
                                ->maxSize(5120)
                                ->required(),
                            TextInput::make('caption')->maxLength(255),
                            TextInput::make('alt_text')->maxLength(255),
                            TextInput::make('display_order')->numeric()->default(0),
                        ])
                        ->columns(2)
                        ->collapsible()
                        ->defaultItems(0)
                        ->addActionLabel('Add Screenshot'),
                ]),

            Section::make('Publication & SEO')
                ->columns(2)
                ->schema([
                    Select::make('status')
                        ->options(Project::STATUSES)
                        ->default(Project::STATUS_DRAFT)
                        ->required(),
                    DateTimePicker::make('published_at'),
                    Toggle::make('is_featured')->label('Featured on Homepage')->default(false),
                    TextInput::make('display_order')->numeric()->default(0)->required(),
                    TextInput::make('seo_title')->maxLength(255)->columnSpanFull(),
                    Textarea::make('seo_description')->rows(2)->columnSpanFull(),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('display_order')
            ->reorderable('display_order')
            ->columns([
                ImageColumn::make('thumbnail_path')->label('Cover')->disk('public')->square(),
                TextColumn::make('title')->searchable()->sortable()->weight('semibold'),
                TextColumn::make('categories.name')->badge()->separator(','),
                TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        Project::STATUS_PUBLISHED => 'success',
                        default => 'warning',
                    })
                    ->sortable(),
                ToggleColumn::make('is_featured')->label('Featured'),
                TextColumn::make('display_order')->label('Order')->sortable(),
                TextColumn::make('updated_at')->since()->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')->options(Project::STATUSES),
                SelectFilter::make('categories')->relationship('categories', 'name'),
                TernaryFilter::make('is_featured')->label('Featured'),
                TrashedFilter::make(),
            ])
            ->recordActions([
                EditAction::make(),
                DeleteAction::make()->requiresConfirmation(),
                RestoreAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make()->requiresConfirmation(),
                    RestoreBulkAction::make(),
                    ForceDeleteBulkAction::make()->requiresConfirmation(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListProjects::route('/'),
            'create' => Pages\CreateProject::route('/create'),
            'edit' => Pages\EditProject::route('/{record}/edit'),
        ];
    }
}
