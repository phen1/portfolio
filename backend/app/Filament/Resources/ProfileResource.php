<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProfileResource\Pages;
use App\Models\Profile;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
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

class ProfileResource extends Resource
{
    protected static ?string $model = Profile::class;

    protected static string|BackedEnum|null $navigationIcon = 'heroicon-o-user-circle';

    protected static string|UnitEnum|null $navigationGroup = 'Identity & Settings';

    protected static ?int $navigationSort = 1;

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Professional Identity')
                ->columns(2)
                ->schema([
                    TextInput::make('full_name')->required()->maxLength(255),
                    TextInput::make('brand_name')->maxLength(80)->placeholder('e.g. DEV.ARCH'),
                    TextInput::make('headline')->required()->maxLength(255)->placeholder('PHP Backend Developer'),
                    TextInput::make('subheadline')->maxLength(255),
                    TextInput::make('years_of_experience_label')->maxLength(100)->placeholder('Nearly 7 Years'),
                    TextInput::make('location')->maxLength(255),
                    Textarea::make('short_bio')->rows(3)->columnSpanFull(),
                ]),

            Section::make('Contact & Availability')
                ->columns(2)
                ->schema([
                    TextInput::make('email')->email()->maxLength(255),
                    TextInput::make('phone')->tel()->maxLength(60),
                    TextInput::make('availability_status')->maxLength(255),
                    Toggle::make('is_available')->label('Currently Available for Work')->default(true),
                ]),

            Section::make('Profile Photo & Curriculum Vitae (CV)')
                ->columns(2)
                ->schema([
                    FileUpload::make('avatar_path')
                        ->label('Profile Image')
                        ->disk('public')
                        ->directory('profile/avatars')
                        ->image()
                        ->imagePreviewHeight('180')
                        ->maxSize(4096),
                    FileUpload::make('cv_path')
                        ->label('CV / Resume File (PDF)')
                        ->disk('public')
                        ->directory('profile/cv')
                        ->acceptedFileTypes(['application/pdf'])
                        ->maxSize(10240)
                        ->downloadable()
                        ->openable(),
                    TextInput::make('cv_filename')
                        ->label('Download Filename (Optional)')
                        ->maxLength(160)
                        ->placeholder('PHP-Backend-Developer-CV.pdf'),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('avatar_path')->label('Avatar')->disk('public')->circular(),
                TextColumn::make('full_name')->searchable()->sortable()->weight('semibold'),
                TextColumn::make('headline')->searchable(),
                TextColumn::make('years_of_experience_label')->label('Experience'),
                IconColumn::make('is_available')->label('Available')->boolean(),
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
            'index' => Pages\ListProfiles::route('/'),
            'create' => Pages\CreateProfile::route('/create'),
            'edit' => Pages\EditProfile::route('/{record}/edit'),
        ];
    }
}
