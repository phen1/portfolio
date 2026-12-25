<?php

namespace App\Policies;

use App\Models\User;

class AdminResourcePolicy
{
    public function viewAny(User $user): bool
    {
        return (bool) $user->is_admin;
    }

    public function view(User $user): bool
    {
        return (bool) $user->is_admin;
    }

    public function create(User $user): bool
    {
        return (bool) $user->is_admin;
    }

    public function update(User $user): bool
    {
        return (bool) $user->is_admin;
    }

    public function delete(User $user): bool
    {
        return (bool) $user->is_admin;
    }

    public function restore(User $user): bool
    {
        return (bool) $user->is_admin;
    }

    public function forceDelete(User $user): bool
    {
        return (bool) $user->is_admin;
    }
}
