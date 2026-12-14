<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Entity;

class EntitySeeder extends Seeder
{
    public function run(): void
    {
        $entities = [
            [
                'name' => 'PT Maju Mundur Tekno',
                'type' => 'Perusahaan',
                'segment' => 'B2B',
                'region' => 'Bandung',
                'is_master' => true,
            ],
            [
                'name' => 'PT Sukses Selalu',
                'type' => 'Perusahaan',
                'segment' => 'B2B',
                'region' => 'Jakarta',
                'is_master' => true,
            ],
            [
                'name' => 'CV Kreatif Digital',
                'type' => 'Perusahaan',
                'segment' => 'B2B',
                'region' => 'Surabaya',
                'is_master' => true,
            ],
            [
                'name' => 'Melati',
                'type' => 'Perusahaan',
                'segment' => 'B2B',
                'region' => 'Bandung',
                'is_master' => true,
            ],
            [
                'name' => 'Melati',
                'type' => 'Instansi',
                'segment' => 'B2G',
                'region' => 'Bandung',
                'is_master' => true,
            ],
            [
                'name' => 'Dinas Pelayanan Anggrek',
                'type' => 'Instansi',
                'segment' => 'B2G',
                'region' => 'Surabaya',
                'is_master' => true,
            ],
            [
                'name' => 'Kantor Layanan Teratai',
                'type' => 'Instansi',
                'segment' => 'B2G',
                'region' => 'Jakarta',
                'is_master' => true,
            ],
            [
                'name' => 'Kantor Layanan Mawar',
                'type' => 'Instansi',
                'segment' => 'B2G',
                'region' => 'Majalengka',
                'is_master' => true,
            ],
            [
                'name' => 'PT Solusi Inovatif',
                'type' => 'Perusahaan',
                'segment' => 'B2B',
                'region' => 'Jakarta',
                'is_master' => false,
            ],
            [
                'name' => 'Kantor Layanan Kenanga',
                'type' => 'Instansi',
                'segment' => 'B2G',
                'region' => 'Cirebon',
                'is_master' => false,
            ],
        ];

        foreach ($entities as $entity) {
            Entity::updateOrCreate(
                [
                    'name' => $entity['name'],
                    'type' => $entity['type'],
                    'segment' => $entity['segment'],
                    'region' => $entity['region'],
                ],
                [
                    'is_master' => $entity['is_master'],
                ]
            );
        }
    }
}
