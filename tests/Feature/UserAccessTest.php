<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_is_redirected_to_login_from_admin_dashboard(): void
    {
        $this->get('/admin/dashboard')
            ->assertRedirect('/login');
    }

    public function test_employee_cannot_access_admin_dashboard(): void
    {
        $account = User::factory()->create();

        $this->actingAs($account)
            ->get('/admin/dashboard')
            ->assertForbidden();

        $this->assertAuthenticatedAs($account);
    }

    public function test_active_admin_can_access_admin_dashboard(): void
    {
        $account = User::factory()->admin()->create();

        $this->actingAs($account)
            ->get('/admin/dashboard')
            ->assertOk();
    }

    public function test_inactive_accounts_cannot_login_with_correct_password(): void
    {
        foreach (['user', 'admin'] as $role) {
            $account = User::factory()->inactive()->create([
                'role' => $role,
            ]);

            $this->from('/login')
                ->post('/login', [
                    'email' => $account->email,
                    'password' => 'password',
                ])
                ->assertRedirect('/login')
                ->assertSessionHasErrors('email');

            $this->assertGuest();
        }
    }

    public function test_inactive_signed_in_employee_is_logged_out(): void
    {
        $account = User::factory()->inactive()->create();

        $this->actingAs($account)
            ->get('/dashboard')
            ->assertRedirect('/login')
            ->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_inactive_signed_in_admin_is_logged_out(): void
    {
        $account = User::factory()->admin()->inactive()->create();

        $this->actingAs($account)
            ->get('/admin/dashboard')
            ->assertRedirect('/login')
            ->assertSessionHasErrors('email');

        $this->assertGuest();
    }
}