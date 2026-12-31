using CatalogAPI.Repositories;
using CatalogAPI.Services;

var builder = WebApplication.CreateBuilder(args);

// Register Controllers
builder.Services.AddControllers();

// OpenAPI configuration
builder.Services.AddOpenApi();

// Dependency Injection
builder.Services.AddScoped<IProductRepository, ProductJsonRepository>();
builder.Services.AddScoped<IProductService, ProductService>();

// CORS Configuration
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactApp", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

// Middleware configuration
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

// Enable CORS
app.UseCors("ReactApp");

app.MapControllers();

app.Run();