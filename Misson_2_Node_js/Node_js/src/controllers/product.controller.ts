import type { IncomingMessage, ServerResponse } from "node:http";
import { json } from "node:stream/consumers";
import { insertProduct, readProduct } from "../service/product.service";
import type { Product } from "../types/product.type";
import { parseBody } from "../utility/parseBody";
import { sendResponse } from "../utility/sendResponse";

export const productController = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  const url = req.url;
  const method = req.method;
  const urlParts = url?.split("/");
  const productId =
    urlParts && urlParts[1] === "product" ? Number(urlParts[2]) : null;

  // Get All Products
  if (url === "/product" && method === "GET") {
    const products = readProduct();
    try {
      return sendResponse(200, res, true, "There are all Product", products);
    } catch (error) {
      return sendResponse(500, res, false, "Something went wrong", error);
    }

    // Get single product`
  } else if (method === "GET" && productId !== null) {
    const products = readProduct();
    const product = products.find((p: Product) => p.id === productId);
    if (!product) {
      sendResponse(404, res, false, "Product Not Found");
    }
    sendResponse(200, res, true, "This is your product", product);

    // Create a product with post method
  } else if (method === "POST" && url === "/product") {
    const body = await parseBody(req);
    const products = readProduct();
    const newProduct = {
      id: Date.now(),
      ...body,
    };
    products.push(newProduct);
    insertProduct(products);
    sendResponse(200, res, true, "Product Added Successfully", newProduct);
    // Update a product with put method
  } else if (method === "PUT" && productId !== null) {
    const body = await parseBody(req);
    const products = readProduct();
    const index = products.findIndex((p: Product) => p.id === productId);

    if (index < 0) {
      sendResponse(404, res, false, "Product Not Found");
    }

    products[index] = {
      id: products[index].id,
      ...body,
    };
    sendResponse(
      200,
      res,
      true,
      "Product Update Successfully",
      products[index],
    );
  } else if (method === "DELETE" && productId !== null) {
    const products = readProduct();
    const index = products.findIndex((p: Product) => p.id === productId);
    const product = products.find((p: Product) => p.id === productId);
    const productName = product.name;

    if (index < 0) {
      res.writeHead(404, { "content-type": "application / json" });
      res.end(
        JSON.stringify({
          message: "Id not found",
          id: productId,
        }),
      );
      console.log("Id not found");
    }

    products.splice(index, 1);
    insertProduct(products);

    res.writeHead(200, { "content-type": "application / json" });
    res.end(
      JSON.stringify({
        message: "Product Deleted successfuly",
        data: null,
        productName: productName,
      }),
    );
  }
};
