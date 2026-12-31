
using CatalogAPI.Entites;

namespace CatalogAPI.Services;

public interface IProductService
{
    List<Product> GetAllProducts();

    Product GetProductById(int id);

    bool Intsert(Product product);

    bool Update(Product product);

    bool Delete(int id);
}
