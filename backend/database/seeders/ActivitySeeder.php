<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Entity;
use App\Models\Activity;

class ActivitySeeder extends Seeder
{
    public function run(): void
    {
        $user = User::where('email', 'demo@visitflow.test')
            ->firstOrFail();

        $activities = [
            [
                'name' => 'PT Maju Mundur Tekno',
                'type' => 'Perusahaan',
                'visit_date' => '2026-12-01',
                'status' => 'VISITED',
                'sales_name' => 'Andi',
            ],
            [
                'name' => 'PT Sukses Selalu',
                'type' => 'Perusahaan',
                'visit_date' => '2026-12-02',
                'status' => 'VISITED',
                'sales_name' => 'Budi',
            ],
            [
                'name' => 'CV Kreatif Digital',
                'type' => 'Perusahaan',
                'visit_date' => '2026-12-03',
                'status' => 'NOT_VISITED',
                'sales_name' => 'Citra',
            ],
            [
                'name' => 'Melati',
                'type' => 'Perusahaan',
                'visit_date' => '2026-12-04',
                'status' => 'VISITED',
                'sales_name' => 'Andi',
            ],
            [
                'name' => 'Melati',
                'type' => 'Instansi',
                'visit_date' => '2026-12-05',
                'status' => 'NOT_VISITED',
                'sales_name' => 'Budi',
            ],
            [
                'name' => 'Dinas Pelayanan Anggrek',
                'type' => 'Instansi',
                'visit_date' => '2026-12-06',
                'status' => 'VISITED',
                'sales_name' => 'Citra',
            ],
            [
                'name' => 'Kantor Layanan Teratai',
                'type' => 'Instansi',
                'visit_date' => '2026-12-07',
                'status' => 'NOT_VISITED',
                'sales_name' => 'Andi',
            ],
            [
                'name' => 'Kantor Layanan Mawar',
                'type' => 'Instansi',
                'visit_date' => '2026-12-08',
                'status' => 'VISITED',
                'sales_name' => 'Budi',
            ],
            [
                'name' => 'PT Solusi Inovatif',
                'type' => 'Perusahaan',
                'visit_date' => '2026-12-09',
                'status' => 'VISITED',
                'sales_name' => 'Citra',
            ],
            [
                'name' => 'Kantor Layanan Kenanga',
                'type' => 'Instansi',
                'visit_date' => '2026-12-10',
                'status' => 'VISITED',
                'sales_name' => 'Andi',
            ],
            [
                'name' => 'PT Solusi Inovatif',
                'type' => 'Perusahaan',
                'visit_date' => '2026-12-15',
                'status' => 'NOT_VISITED',
                'sales_name' => 'Budi',
            ],
            [
                'name' => 'PT Maju Mundur Tekno',
                'type' => 'Perusahaan',
                'visit_date' => '2026-12-20',
                'status' => 'NOT_VISITED',
                'sales_name' => 'Citra',
            ],
        ];

        foreach ($activities as $activity) {
            $entity = Entity::where('name', $activity['name'])
                ->where('type', $activity['type'])
                ->firstOrFail();

            Activity::updateOrCreate(
                [
                    'user_id' => $user->id,
                    'entity_id' => $entity->id,
                    'visit_date' => $activity['visit_date'],
                    'sales_name' => $activity['sales_name'],
                ],
                [
                    'segment' => $entity->segment,
                    'status' => $activity['status'],
                ]
            );
        }
    }
}
