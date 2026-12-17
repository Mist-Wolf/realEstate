<?php

namespace Tests\Feature;

use App\Models\Property;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class PropertyCreationTest extends TestCase
{
    use RefreshDatabase;

    #[Test]
    public function user_can_create_property_with_all_fields()
    {
        Storage::fake('public');

        $user = User::factory()->create(['role' => 'user']);

        $this->actingAs($user);

        $response = $this->post(route('user.properties.store'), [
            'title' => 'Beautiful 3BR Apartment',
            'description' => 'A lovely apartment in the city center',
            'type' => 'rent',
            'bedrooms' => 3,
            'bathrooms' => 2,
            'price' => 1500.00,
            'address' => '123 Main Street, Downtown',
            'location' => 'Downtown District',
            'latitude' => 40.7128,
            'longitude' => -74.0060,
            'furnished' => true,
            'status' => 'available',
            'images' => [
                UploadedFile::fake()->create('property1.jpg', 100, 'image/jpeg'),
                UploadedFile::fake()->create('property2.jpg', 100, 'image/jpeg'),
            ],
        ]);

        $response->assertRedirect(route('properties.index'));
        $response->assertSessionHas('success', 'Property submitted successfully!');

        $this->assertDatabaseHas('properties', [
            'title' => 'Beautiful 3BR Apartment',
            'description' => 'A lovely apartment in the city center',
            'type' => 'rent',
            'bedrooms' => 3,
            'bathrooms' => 2,
            'price' => 1500.00,
            'address' => '123 Main Street, Downtown',
            'location' => 'Downtown District',
            'latitude' => 40.7128,
            'longitude' => -74.0060,
            'furnished' => true,
            'status' => 'available',
            'user_id' => $user->id,
        ]);

        // Verify images were stored
        $property = Property::where('title', 'Beautiful 3BR Apartment')->first();
        $this->assertCount(2, $property->images);
    }

    #[Test]
    public function agent_can_create_property()
    {
        Storage::fake('public');

        $agent = User::factory()->create(['role' => 'agent']);

        $this->actingAs($agent);

        $response = $this->post(route('agent.properties.store'), [
            'title' => 'Luxury Villa',
            'description' => 'A stunning villa with pool',
            'type' => 'sale',
            'bedrooms' => 5,
            'bathrooms' => 4,
            'price' => 500000.00,
            'address' => '456 Beach Road',
            'location' => 'Beachfront',
            'latitude' => 25.7617,
            'longitude' => -80.1918,
            'furnished' => false,
            'images' => [
                UploadedFile::fake()->create('villa1.jpg', 100, 'image/jpeg'),
            ],
        ]);

        $response->assertRedirect(route('agent.dashboard'));
        $response->assertSessionHas('success', 'Property added successfully!');

        $this->assertDatabaseHas('properties', [
            'title' => 'Luxury Villa',
            'location' => 'Beachfront',
            'user_id' => $agent->id,
        ]);
    }

    #[Test]
    public function property_creation_requires_valid_status()
    {
        $user = User::factory()->create(['role' => 'user']);

        $this->actingAs($user);

        $response = $this->post(route('user.properties.store'), [
            'title' => 'Test Property',
            'description' => 'Test Description',
            'type' => 'rent',
            'bedrooms' => 2,
            'bathrooms' => 1,
            'price' => 1000,
            'address' => 'Test Address',
            'furnished' => false,
            'status' => 'occupied', // Invalid - should be 'rented'
            'images' => [
                UploadedFile::fake()->create('test.jpg', 100, 'image/jpeg'),
            ],
        ]);

        $response->assertSessionHasErrors('status');
    }

    #[Test]
    public function property_creation_accepts_rented_status()
    {
        Storage::fake('public');

        $user = User::factory()->create(['role' => 'user']);

        $this->actingAs($user);

        $response = $this->post(route('user.properties.store'), [
            'title' => 'Rented Property',
            'description' => 'Already rented',
            'type' => 'rent',
            'bedrooms' => 2,
            'bathrooms' => 1,
            'price' => 1000,
            'address' => 'Test Address',
            'furnished' => false,
            'status' => 'rented', // Valid status
            'images' => [
                UploadedFile::fake()->create('test.jpg', 100, 'image/jpeg'),
            ],
        ]);

        $response->assertRedirect(route('properties.index'));
        $this->assertDatabaseHas('properties', [
            'title' => 'Rented Property',
            'status' => 'rented',
        ]);
    }

    #[Test]
    public function property_creation_accepts_webp_images()
    {
        Storage::fake('public');

        $user = User::factory()->create(['role' => 'user']);

        $this->actingAs($user);

        $response = $this->post(route('user.properties.store'), [
            'title' => 'Modern Apartment',
            'description' => 'With WebP images',
            'type' => 'rent',
            'bedrooms' => 2,
            'bathrooms' => 1,
            'price' => 1200,
            'address' => 'Test Address',
            'furnished' => true,
            'status' => 'available',
            'images' => [
                UploadedFile::fake()->create('photo.webp', 100, 'image/webp'),
                UploadedFile::fake()->create('photo2.jpg', 100, 'image/jpeg'),
            ],
        ]);

        $response->assertRedirect(route('properties.index'));
        
        $property = Property::where('title', 'Modern Apartment')->first();
        $this->assertCount(2, $property->images);
    }

    #[Test]
    public function user_can_view_their_properties()
    {
        $user = User::factory()->create(['role' => 'user']);
        
        Property::factory()->count(3)->create(['user_id' => $user->id]);

        $this->actingAs($user);

        $response = $this->get(route('properties.my'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Properties/MyProperties')
            ->has('properties', 3)
        );
    }

    #[Test]
    public function location_field_is_optional()
    {
        Storage::fake('public');

        $user = User::factory()->create(['role' => 'user']);

        $this->actingAs($user);

        $response = $this->post(route('user.properties.store'), [
            'title' => 'Property Without Location',
            'description' => 'No location specified',
            'type' => 'rent',
            'bedrooms' => 1,
            'bathrooms' => 1,
            'price' => 800,
            'address' => '789 Street',
            // location field omitted
            'furnished' => false,
            'status' => 'available',
            'images' => [
                UploadedFile::fake()->create('test.jpg', 100, 'image/jpeg'),
            ],
        ]);

        $response->assertRedirect(route('properties.index'));
        
        $this->assertDatabaseHas('properties', [
            'title' => 'Property Without Location',
            'location' => null,
        ]);
    }
}
