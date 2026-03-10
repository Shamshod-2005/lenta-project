import { categoryApi, productApi } from "@/serveces/api";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

const Products = () => {

  // const data = [{ name: "shamshod" }, { name: "Akmal" }]

  const { t } = useTranslation();

  const [search, setSearch] = useState("");
  const [selectCategory, setSelectCategory] = useState("all");
  const [productSort, setProductSort] = useState("");

  //Get categories
  const { data: category } = useQuery({
    queryKey: ["categories"],
    queryFn: categoryApi.getCategories,

  })

  //Get Products

  const { data: products } = useQuery({
    queryKey: ["Products", search, selectCategory, productSort],
    queryFn: () => productApi.getProducts({ productName: search, categoryId: selectCategory, sort: productSort }),
  })

  return (
    <div id="products" className="mt-15">
      {/* 
    {
      data.map((item) => (
        <p>{item.name}</p>
      ))
    } */}


      <div className="container mx-auto px-4">

        {/* Categories */}
        <h1 className="font-black text-2xl">{t("Kategoriyalar")}</h1>
        <div className="grid grid-cols-5 gap-8 pt-8">
          {
            category?.map((item) => (
              <div key={item.id} className={`cursor-pointer border p-4 rounded-lg transition-all duration-200 
      ${selectCategory === item.id
                  ? "border-2 border-primary shadow-lg"
                  : "border"
                }
    `} onClick={() => setSelectCategory(item.id)} >


                <Card className="relative mx-auto w-full max-w-sm pt-0">

                  <div className="absolute inset-0 z-30 aspect-video" />
                  <img src={item.img_url} alt={item.name} />

                  <CardHeader>
                    <CardAction>
                      {/* <Badge variant="secondary">Featured</Badge> */}
                    </CardAction>
                    <CardTitle> <h2 className="font-bold">{item.name}</h2></CardTitle>
                    <CardDescription>
                      <p>{item.description}</p>
                    </CardDescription>
                  </CardHeader>

                </Card>

              </div>
            ))
          }
        </div>

        {/* Barcha kerakli narsalar bitta joyda */}



        <div className="flex gap-5 mt-5 w-max-5xl">

          <Input placeholder={t("Mahsulotlarni qidirish")} onChange={(e) => setSearch(e.target.value)} value={search} />

          <Select onValueChange={(val) => setSelectCategory(val)} value={selectCategory}>
            <SelectTrigger className="w-full max-w-48">
              <SelectValue placeholder={t("Barcha kategoriyalar")} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">{t("Barcha kategoriyalar")}</SelectItem>

                {
                  category?.map((item) => (

                    <SelectItem value={item.id}>{item.name}</SelectItem>
                  ))
                }

              </SelectGroup>
            </SelectContent>
          </Select>

          <Select onValueChange={(val) => setProductSort(val)} defaultValue={productSort}>
            <SelectTrigger className="w-full max-w-48">
              <SelectValue placeholder={t("Odatiy tartib")} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="default">{t("Odatiy tartib")}</SelectItem>
                <SelectItem value="price">{t("Arzonroq")}</SelectItem>
                <SelectItem value="-price">{t("Qimmatroq")}</SelectItem>
                <SelectItem value="name">{t("Nomi bo'yicha (A-Z")}</SelectItem>
                <SelectItem value="-name">{t("Nomi bo'yicha (Z-A")}</SelectItem>

              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {/* Products */}
        <div className="mt-8">
          <h1 className="font-bold text-2xl">Products</h1>
          <div className="grid grid-cols-4 gap-8">
            {
              products?.map((item) => (
                <div key={item.id} className="">

                  <Card className="relative mx-auto w-full max-w-sm pt-0 ">
                    <div className="absolute inset-0 z-30 aspect-video " />
                    <img src={item.img_url} alt={item.name}  />
                    <CardHeader>

                      <CardTitle> <h1>{item.name}</h1></CardTitle>
                      <p>{item.price}</p>
                      <p>{item.stock}</p>
                    </CardHeader>
                    <CardFooter>
                      <Button className="w-full">View Event</Button>
                    </CardFooter>
                  </Card>
                </div>

              ))
            }
          </div>
        </div>
      </div>
    </div>
  )
};

export default Products;
