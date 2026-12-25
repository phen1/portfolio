<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ExperienceResource\Pages;
use App\Models\Experience;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\RestoreAction;
use Filament\Actions\RestoreBulkAction;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Get;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Filters\TrashedFilter;
use Filament\Tables\Table;
use UnitEnum;

class ExperienceResource extends Resource
{
    protected static ?string $model = Experience::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-briefcase';

    protected static string|UnitEnum|null $navigationGroup = 'Portfolio Content';

    protected static ?int $navigationSort = 2;

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Role & Organization')
                ->columns(2)
                ->schema([
                    TextInput::make('company_name')->required()->maxLength(255),
                    TextInput::make('job_title')->required()->maxLength(255),
                    TextInput::make('employment_type')->maxLength(60)->placeholder('Full-time / Contract'),
                    TextInput::make('location')->maxLength(255),
                    DatePicker::make('start_date')->required(),
                    DatePicker::make('end_date')
                        ->hidden(fn (Get $get): bool => (bool) $get('is_current')),
                    Toggle::make('is_current')->label('Current Position')->live()->default(false),
                    TextInput::make('period_label')
                        ->maxLength(120)
                        ->helperText('Optional custom period label (overrides formatted dates).'),
                    Textarea::make('description')->rows(3)->columnSpanFull(),
                ]),

            Section::make('Responsibilities, Technologies & Achievements')
                ->schema([
                    Repeater::make('responsibilities')
                        ->simple(TextInput::make('item')->required()->maxLength(300))
                        ->addActionLabel('Add Responsibility')
                        ->defaultItems(0),
                    TagsInput::make('technologies')
                        ->placeholder('Add technology (e.g. PHP, Laravel, MySQL)'),
                    Repeater::make('achievements')
                        ->simple(TextInput::make('item')->required()->maxLength(300))
                        ->addActionLabel('Add Verified Achievement')
                        ->helperText('Only add real, verifiable outcomes.')
                        ->defaultItems(0),
                ]),

            Section::make('Publication & Ordering')
                ->columns(2)
                ->schema([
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
                TextColumn::make('job_title')->searchable()->sortable()->weight('semibold'),
                TextColumn::make('company_name')->searchable()->sortable(),
                TextColumn::make('formatted_period')->label('Period'),
                IconColumn::make('is_current')->label('Current')->boolean(),
                ToggleColumn::make('is_published')->label('Published'),
                TextColumn::make('display_order')->label('Order')->sortable(),
            ])
            ->filters([
                TernaryFilter::make('is_published')->label('Published'),
                TernaryFilter::make('is_current')->label('Current Role'),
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
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListExperiences::route('/'),
            'create' => Pages\CreateExperience::route('/create'),
            'edit' => Pages\EditExperience::route('/{record}/edit'),
        ];
    }
}
