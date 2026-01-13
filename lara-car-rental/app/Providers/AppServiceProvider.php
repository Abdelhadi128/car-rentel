<?php

namespace App\Providers;

use App\Enums\userRole;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::define('only_admins', function(User $user){
            return $user->role === userRole::ADMINE;
        });

        Gate::define('only_secretary', function(User $user){
            return $user->role == userRole::SECRETARY;
        });

        Gate::define('reservation_manage', function(User $user){
            return $user->id === Auth::user()->id || $user->role === userRole::ADMINE || $user->role === userRole::SECRETARY;
        });
    }
}
