import { connectToDatabase } from './mongodb';
import { User } from '../models/User';
import { Product } from '../models/Product';
import { Category } from '../models/Category';
import bcrypt from 'bcryptjs';

export async function seedDatabase() {
  try {
    await connectToDatabase();
    
    console.log('🌱 Seeding database...');
    
    // پاک کردن داده‌های قبلی
    await User.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});
    
    // ایجاد دسته‌بندی‌ها
    const categories = await Category.insertMany([
      { name: 'پیتزا', slug: 'pizza', description: 'انواع پیتزاهای ایتالیایی و ایرانی' },
      { name: 'برگر', slug: 'burger', description: 'برگرهای خانگی با گوشت تازه' },
      { name: 'ساندویچ', slug: 'sandwich', description: 'ساندویچ‌های سرد و گرم' },
      { name: 'سالاد', slug: 'salad', description: 'سالادهای تازه و سالم' },
      { name: 'نوشیدنی', slug: 'beverage', description: 'نوشیدنی‌های سرد و گرم' },
    ]);
    
    // ایجاد کاربر ادمین
    const adminPassword = await bcrypt.hash('Admin123!', 10);
    const adminUser = await User.create({
      fullName: 'مدیر سیستم',
      email: 'admin@restaurant.com',
      phone: '09123456789',
      password: adminPassword,
      role: 'admin',
      emailVerified: true,
      isActive: true,
    });
    
    // ایجاد کاربر عادی
    const userPassword = await bcrypt.hash('User123!', 10);
    const regularUser = await User.create({
      fullName: 'کاربر تست',
      email: 'user@test.com',
      phone: '09129876543',
      password: userPassword,
      emailVerified: true,
      isActive: true,
    });
    
    // ایجاد محصولات
    const products = await Product.insertMany([
      {
        name: 'پیتزا مخلوط ویژه',
        slug: 'pizza-mixed-special',
        description: 'پیتزا با سس مخصوص، قارچ، فلفل دلمه‌ای، زیتون، ژامبون و پنیر موزارلا',
        shortDescription: 'پیتزا مخلوط با بهترین مواد',
        price: 125000,
        discountPrice: 110000,
        stockQuantity: 100,
        images: ['/images/pizza-mixed.jpg'],
        category: categories[0]._id,
        isFeatured: true,
        isActive: true,
        preparationTime: 25,
        calories: 850,
        rating: 4.5,
        totalReviews: 42,
        ingredients: ['پنیر موزارلا', 'قارچ', 'فلفل دلمه‌ای', 'زیتون', 'ژامبون'],
        spiceLevel: 'medium',
        servingSize: '۳۵ سانتی',
      },
      {
        name: 'برگر ویژه',
        slug: 'burger-special',
        description: 'برگر ۲۰۰ گرمی با پنیر چدار، کاهو، گوجه و سس مخصوص',
        shortDescription: 'برگر ویژه با گوشت تازه',
        price: 98000,
        stockQuantity: 50,
        images: ['/images/burger-special.jpg'],
        category: categories[1]._id,
        isFeatured: true,
        isActive: true,
        preparationTime: 15,
        calories: 650,
        rating: 4.3,
        totalReviews: 28,
        ingredients: ['گوشت گوساله', 'پنیر چدار', 'کاهو', 'گوجه', 'نان برگر'],
        spiceLevel: 'mild',
        servingSize: '۱ عدد',
      },
      {
        name: 'ساندویچ مرغ',
        slug: 'chicken-sandwich',
        description: 'ساندویچ مرغ گریل شده با سبزیجات تازه',
        shortDescription: 'ساندویچ مرغ گریل',
        price: 65000,
        stockQuantity: 75,
        images: ['/images/chicken-sandwich.jpg'],
        category: categories[2]._id,
        isFeatured: true,
        isActive: true,
        preparationTime: 10,
        calories: 420,
        rating: 4.2,
        totalReviews: 19,
        ingredients: ['مرغ گریل', 'کاهو', 'گوجه', 'خیارشور', 'سس مخصوص'],
        servingSize: '۱ عدد',
      },
    ]);
    
    console.log('✅ Database seeded successfully!');
    console.log(`👥 Users created: 2`);
    console.log(`📦 Products created: ${products.length}`);
    console.log(`🗂️ Categories created: ${categories.length}`);
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    throw error;
  }
}

// اگر مستقیم اجرا شد
if (require.main === module) {
  seedDatabase().then(() => {
    console.log('🎉 Seeding completed!');
    process.exit(0);
  }).catch(error => {
    console.error('💥 Seeding failed:', error);
    process.exit(1);
  });
}