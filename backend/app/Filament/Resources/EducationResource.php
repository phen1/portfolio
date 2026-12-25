<?php

namespace App\Filament\Resources;

use App\Filament\Resources\EducationResource\Pages;
use App\Models\Education;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\RestoreAction;
use Filament\Actions\RestoreBulkAction;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Filters\TrashedFilter;
use Filament\Tables\Table;
use UnitEnum;

class EducationResource extends Resource
{
    protected static ?string $model = Education::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-academic-cap';

    protected static string|UnitEnum|null $navigationGroup = 'Portfolio Content';

    protected static ?string $navigationLabel = 'Education';

    protected static ?int $navigationSort = 4;

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Academic Background')
                ->columns(2)
                ->schema([
                    TextInput::make('institution')->required()->maxLength(255),
                    TextInput::make('degree')->required()->maxLength(255),
                    TextInput::make('field_of_study')->maxLength(255),
                    TextInput::make('location')->maxLength(255),
                    TextInput::make('start_year')->maxLength(20)->placeholder('e.g. 2015'),
                    TextInput::make('end_year')->maxLength(20)->placeholder('e.g. 2019'),
                    Textarea::make('description')->rows(3)->columnSpanFull(),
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
                TextColumn::make('degree')->searchable()->sortable()->weight('semibold'),
                TextColumn::make('institution')->searchable()->sortable(),
                TextColumn::make('field_of_study')->placeholder('—'),
                TextColumn::make('start_year')->label('From')->placeholder('—'),
                TextColumn::make('end_year')->label('To')->placeholder('—'),
                ToggleColumn::make('is_published')->label('Published'),
            ])
            ->filters([
                TernaryFilter::make('is_published')->label('Published'),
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
            'index' => Pages\ListEducations::route('/'),
            'create' => Pages\CreateEducation::route('/create'),
            'edit' => Pages\EditEducation::route('/{record}/edit'),
        ];
    }
}
