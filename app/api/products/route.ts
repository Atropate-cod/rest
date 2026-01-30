import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';
import { Product } from '@/lib/models/Product';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const skip = (page - 1) * limit;
    
    // ساخت query
    const query: any = { isActive: true };
    
    if (category) {
      query.category = category;
    }
    
    if (featured === 'true') {
      query.isFeatured = true;
    }
    
    if (search) {
      query.$text = { $search: search };
    }
    
    // دریافت محصولات
    const [products, total] = await Promise.all([
      Product.find(query)
        .populate('category', 'name slug')
        .sort({ isFeatured: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(query),
    ]);
    
    return NextResponse.json({ 
      success: true, 
      data: products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      }
    });
    
  } catch (error) {
    console.error('Get products error:', error);
    return NextResponse.json(
      { success: false, error: 'خطای سرور' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    
    const body = await request.json();
    
    // اعتبارسنجی
    if (!body.name || !body.slug || !body.price || !body.category) {
      return NextResponse.json(
        { success: false, error: 'فیلدهای ضروری را پر کنید' },
        { status: 400 }
      );
    }
    
    // ایجاد محصول
    const product = await Product.create({
      name: body.name,
      slug: body.slug,
      description: body.description,
      shortDescription: body.shortDescription,
      price: body.price,
      discountPrice: body.discountPrice,
      stockQuantity: body.stockQuantity || 0,
      sku: body.sku,
      images: body.images || [],
      category: body.category,
      isFeatured: body.isFeatured || false,
      preparationTime: body.preparationTime,
      calories: body.calories,
      ingredients: body.ingredients || [],
      spiceLevel: body.spiceLevel,
      servingSize: body.servingSize,
    });
    
    return NextResponse.json({ 
      success: true, 
      data: product,
      message: 'محصول با موفقیت ایجاد شد'
    }, { status: 201 });
    
  } catch (error: any) {
    console.error('Create product error:', error);
    
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: 'این slug یا SKU قبلاً استفاده شده است' },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: error.message || 'خطای سرور' },
      { status: 500 }
    );
  }
}