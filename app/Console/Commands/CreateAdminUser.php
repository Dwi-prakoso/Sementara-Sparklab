<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

class CreateAdminUser extends Command
{
    protected $signature = 'sparklab:create-admin';

    protected $description = 'Membuat akun admin SparkLab';

    public function handle(): int
    {
        $data = [
            'name' => trim((string) $this->ask('Nama admin')),
            'email' => Str::lower(trim((string) $this->ask('Email admin'))),
            'password' => $this->secret('Password minimal 12 karakter', false),
            'password_confirmation' => $this->secret('Ulangi password', false),
        ];

        $validator = Validator::make($data, [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'email',
                'max:255',
                'unique:users,email',
            ],
            'password' => [
                'required',
                'string',
                'confirmed',
                Password::min(12),
            ],
        ]);

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $message) {
                $this->error($message);
            }

            return self::FAILURE;
        }

        $admin = new User;
        $admin->name = $data['name'];
        $admin->email = $data['email'];
        $admin->password = Hash::make($data['password']);
        $admin->role = 'admin';
        $admin->is_active = true;
        $admin->save();

        $this->info('Akun admin berhasil dibuat.');

        return self::SUCCESS;
    }
}