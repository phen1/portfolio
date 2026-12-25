<?php

namespace App\Filament\Resources;

use App\Filament\Resources\CertificationResource\Pages;
use App\Models\Certification;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\RestoreAction;
use Filament\Actions\RestoreBulkAction;
use Filament\Forms\Components\DatePicker;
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

class CertificationResource extends Resource
{
    protected static ?string $model = Certification::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-shield-check';

    protected static string|UnitEnum|null $navigationGroup = 'Portfolio Content';

    protected static ?int $navigationSort = 5;

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Certification Details')
                ->columns(2)
                ->schema([
                    TextInput::make('title')->required()->maxLength(255),
                    TextInput::make('issuer')->required()->maxLength(255),
                    DatePicker::make('issue_date'),
                    DatePicker::make('expiry_date'),
                    TextInput::make('credential_id')->maxLength(160),
                    TextInput::make('credential_url')->url()->maxLength(255),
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
                TextColumn::make('title')->searchable()->sortable()->weight('semibold'),
                TextColumn::make('issuer')->searchable()->sortable(),
                TextColumn::make('issue_date')->date()->sortable()->placeholder('—'),
                ToggleColumn::make('is_published')->label('Published'),
                TextColumn::make('display_order')->label('Order')->sortable(),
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
            'index' => Pages\ListCertifications::route('/'),
            'create' => Pages\CreateCertification::route('/create'),
            'edit' => Pages\EditCertification::route('/{record}/edit'),
        ];
    }
}
