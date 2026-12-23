<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserIsAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        $account = $request->user();

        abort_unless(
            $account instanceof User
                && $account->is_active
                && $account->isAdmin(),
            403,
            'Halaman ini hanya dapat diakses oleh admin.'
        );

        return $next($request);
    }
}