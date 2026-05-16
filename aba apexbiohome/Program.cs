using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Hosting;
using System;
using System.IO;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// Serve static files from the wwwroot folder
app.UseStaticFiles();

// Redirect the app root to the static HTML page
app.MapGet("/", () => Results.Redirect("/HTMLPage1.html"));

// Endpoint para submissão do formulário de contato
app.MapPost("/api/contact", async (HttpRequest req) =>
{
    try
    {
        var dto = await req.ReadFromJsonAsync<ContactDto>();
        if (dto == null || string.IsNullOrWhiteSpace(dto.Name) || string.IsNullOrWhiteSpace(dto.Email))
            return Results.BadRequest(new { message = "Nome e email são obrigatórios." });

        // Aqui você pode persistir a mensagem ou enviar um email.
        // Por enquanto apenas retornamos uma confirmação.
        return Results.Ok(new { message = $"Obrigado, {dto.Name}! Recebemos seu email: {dto.Email}" });
    }
    catch (Exception ex)
    {
        return Results.Problem(detail: ex.Message);
    }
});

// Fallback: servir a página HTML para rotas desconhecidas (útil para SPA)
app.MapFallback(async context =>
{
    context.Response.ContentType = "text/html; charset=utf-8";
    await context.Response.SendFileAsync(Path.Combine(app.Environment.ContentRootPath, "wwwroot", "HTMLPage1.html"));
});

app.Run();

record ContactDto(string Name, string Email);
