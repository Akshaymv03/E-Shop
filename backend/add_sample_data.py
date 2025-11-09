import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ecommerce.settings')
django.setup()

from products.models import Category, Product

# Clear existing data (optional)
print("Clearing existing data...")
Product.objects.all().delete()
Category.objects.all().delete()

# Add Categories
print("Adding categories...")
categories = {
    'Electronics': Category.objects.create(
        name='Electronics',
        description='Latest electronic gadgets and devices'
    ),
    'Clothing': Category.objects.create(
        name='Clothing',
        description='Fashion and apparel for all'
    ),
    'Books': Category.objects.create(
        name='Books',
        description='Books and educational materials'
    ),
    'Home & Kitchen': Category.objects.create(
        name='Home & Kitchen',
        description='Home appliances and kitchen essentials'
    ),
    'Sports & Outdoors': Category.objects.create(
        name='Sports & Outdoors',
        description='Sports equipment and outdoor gear'
    ),
}

# Add Products
print("Adding products...")
products = [
    {
        'name': 'iPhone 14 Pro',
        'description': 'The latest iPhone with A16 Bionic chip, 48MP camera, and dynamic island.',
        'price': 999.99,
        'category': categories['Electronics'],
        'stock': 50
    },
    {
        'name': 'MacBook Air M2',
        'description': 'Supercharged by M2 chip. 13.6-inch Liquid Retina display.',
        'price': 1199.99,
        'category': categories['Electronics'],
        'stock': 30
    },
    {
        'name': 'AirPods Pro 2',
        'description': 'Active Noise Cancellation and spatial audio.',
        'price': 249.99,
        'category': categories['Electronics'],
        'stock': 100
    },
    {
        'name': 'Cotton Classic T-Shirt',
        'description': '100% premium cotton, comfortable fit.',
        'price': 29.99,
        'category': categories['Clothing'],
        'stock': 200
    },
    {
        'name': 'Slim Fit Denim Jeans',
        'description': 'Stylish slim fit jeans made from premium denim.',
        'price': 59.99,
        'category': categories['Clothing'],
        'stock': 150
    },
    {
        'name': 'The Great Gatsby',
        'description': 'Classic American novel by F. Scott Fitzgerald.',
        'price': 14.99,
        'category': categories['Books'],
        'stock': 75
    },
    {
        'name': 'Python Programming for Beginners',
        'description': 'Comprehensive guide to learning Python.',
        'price': 39.99,
        'category': categories['Books'],
        'stock': 60
    },
    {
        'name': 'Automatic Coffee Machine',
        'description': 'Brew perfect coffee every time.',
        'price': 79.99,
        'category': categories['Home & Kitchen'],
        'stock': 40
    },
    {
        'name': 'Premium Yoga Mat',
        'description': 'Non-slip, eco-friendly yoga mat.',
        'price': 34.99,
        'category': categories['Sports & Outdoors'],
        'stock': 80
    },
    {
        'name': 'Fitness Smart Watch',
        'description': 'Track your fitness goals with heart rate monitor.',
        'price': 199.99,
        'category': categories['Electronics'],
        'stock': 45
    },
]

for product_data in products:
    Product.objects.create(**product_data)
    print(f"Added: {product_data['name']}")

print("\n✅ Sample data added successfully!")
print(f"Categories: {Category.objects.count()}")
print(f"Products: {Product.objects.count()}")