
using CatalogAPI.Entites;
using CatalogAPI.Repositories;

namespace CatalogAPI.Services;

public class ProductService : IProductService
{
    private readonly IProductRepository _repository;

    public ProductService(IProductRepository repository)
    {
        _repository = repository;
    }

    // GET ALL
    public List<Product> GetAllProducts()
    {
        return _repository.GetAll();
    }

    // GET BY ID
    public Product GetProductById(int id)
    {
        return _repository.GetById(id);
    }

    // CREATE
    public bool Intsert(Product product)
    {
        return _repository.Create(product);
    }

    // UPDATE
    public bool Update(Product product)
    {
        return _repository.Update(product);
    }

    // DELETE
    public bool Delete(int id)
    {
        return _repository.Delete(id);
    }
}
