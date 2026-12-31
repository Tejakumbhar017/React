
using CatalogAPI.Entites;
using CatalogAPI.Helpers;

namespace CatalogAPI.Repositories;

public class ProductJsonRepository : IProductRepository
{
    private readonly string filePath =
        Path.Combine(AppContext.BaseDirectory, "Data", "products.json");

    public ProductJsonRepository()
    {
        Directory.CreateDirectory(
            Path.GetDirectoryName(filePath)!
        );

        if (!File.Exists(filePath))
        {
            File.WriteAllText(filePath, "[]");
        }
    }

    // GET ALL
    public List<Product> GetAll()
    {
        Console.WriteLine("Get All method invoked");

        return PersistManager.Load<Product>(filePath);
    }

    // GET BY ID
    public Product GetById(int id)
    {
        List<Product> allProducts = GetAll();

        Product theProduct = null;

        for (int i = 0; i < allProducts.Count; i++)
        {
            if (allProducts[i].Id == id)
            {
                theProduct = allProducts[i];
                break;
            }
        }

        return theProduct;
    }

    // CREATE
    public bool Create(Product theProduct)
    {
        List<Product> allProducts = GetAll();

        if (allProducts.Any(p => p.Id == theProduct.Id))
        {
            return false;
        }

        allProducts.Add(theProduct);

        PersistManager.Dump(filePath, allProducts);

        return true;
    }

    // UPDATE
    public bool Update(Product productToUpdate)
    {
        List<Product> allProducts = GetAll();

        for (int i = 0; i < allProducts.Count; i++)
        {
            if (allProducts[i].Id == productToUpdate.Id)
            {
                allProducts[i] = productToUpdate;

                PersistManager.Dump(filePath, allProducts);

                return true;
            }
        }

        return false;
    }

    // DELETE
    public bool Delete(int id)
    {
        List<Product> allProducts = GetAll();

        Product existingProduct = allProducts
            .FirstOrDefault(p => p.Id == id);

        if (existingProduct == null)
        {
            return false;
        }

        allProducts.Remove(existingProduct);

        PersistManager.Dump(filePath, allProducts);

        return true;
    }
}
