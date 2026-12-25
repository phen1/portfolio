<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProjectImageResource\Pages;
use App\Models\ProjectImage;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use UnitEnum;

class ProjectImageResource extends Resource
{
    protected static ?string $model = ProjectImage::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-photo';

    protected static string|UnitEnum|null $navigationGroup = 'Projects';

    protected static ?string $navigationLabel = 'Project Images';

    protected static ?int $navigationSort = 3;

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()->with('project');
    }

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Project Gallery Image')
                ->columns(2)
                ->schema([
                    Select::make('project_id')
                        ->relationship('project', 'title')
                        ->required()
                        ->searchable()
                        ->preload(),
                    TextInput::make('display_order')->numeric()->default(0)->required(),
                    FileUpload::make('image_path')
                        ->label('Screenshot File')
                        ->disk('public')
                        ->directory('projects/gallery')
                        ->image()
                        ->imagePreviewHeight('220')
                        ->maxSize(5120)
                        ->required()
                        ->columnSpanFull(),
                    TextInput::make('caption')->maxLength(255),
                    TextInput::make('alt_text')->maxLength(255),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('display_order')
            ->columns([
                ImageColumn::make('image_path')->label('Preview')->disk('public')->square(),
                TextColumn::make('project.title')->label('Project')->searchable()->sortable()->weight('semibold'),
                TextColumn::make('caption')->limit(45)->searchable()->placeholder('—'),
                TextColumn::make('display_order')->label('Order')->sortable(),
                TextColumn::make('created_at')->since()->sortable(),
            ])
            ->filters([
                SelectFilter::make('project_id')->label('Project')->relationship('project', 'title'),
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
            'index' => Pages\ListProjectImages::route('/'),
            'create' => Pages\CreateProjectImage::route('/create'),
            'edit' => Pages\EditProjectImage::route('/{record}/edit'),
        ];
    }
}
