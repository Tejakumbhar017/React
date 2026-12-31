
using System.Text.Json;

namespace CatalogAPI.Helpers;

public class PersistManager
{
    public static List<T> Load<T>(string filePath)
    {
        string json = File.ReadAllText(filePath);

        List<T>? data = JsonSerializer.Deserialize<List<T>>(json);

        return data ?? new List<T>();
    }

    public static void Dump<T>(string filePath, List<T> data)
    {
        string json = JsonSerializer.Serialize(
            data,
            new JsonSerializerOptions
            {
                WriteIndented = true
            }
        );

        File.WriteAllText(filePath, json);
    }
}
