import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { productApi } from "@/serveces/api";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

const ProductDetails = () => {
  const { t } = useTranslation();

  const { id } = useParams();

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => productApi.getProductById(id),
    enabled: !!id,
  });
  console.log(product)

  if (isLoading) return <div>Loading...</div>;
  if (isError || !product) return <div>Ma'lumot topilmadi!</div>;

  return (
    <div className="container mx-auto p-4">
      <div>
        {/* <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="home" className=" mb-10 text-sm inline-flex items-center font-medium text-muted-foreground hover:text-primary transition-colors">{t("Mahsulotlaraga qaytish")}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />


          </BreadcrumbList>
        </Breadcrumb> */}
      </div >

      <div className="grid grid-cols-2 gap-8 lg:gap-16 mt-15">

        <div className=" aspect-square bg-muted rounded-2xl flex items-center justify-center text-9xl font-bold text-primary/2 ">
          <img
            src={product.img_url || "/placeholder.png"}
            alt={product.name}
            className="w-full h-full object-cover transition-transform  duration-500  rounded-2xl "
          />
        </div>


        <div className="flex flex-col gap-5">
          <div className="flex flex-col h-full border rounded-2xl p-6 shadow-sm  bg-card">

            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <span className="text-xs rounded-full px-2.5 py-0.5 font-semibold inline-flex items-center border transition-colors bg-primary/20 border-transparent text-primary hover:bg-primary/20">{product.category.name}</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-foreground ">{product.name}</h1>

            <div className="flex items-baseline gap-2 text-primary mb-6">
              <h2 className="mt-2 font-black text-4xl "> {product.price} so'm</h2>
            </div>

            <div className="flex-1 w-full bg-muted/40 rounded-xl p-4 md:p-5 mb-8 border border/border/50">
              <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">{t("Mahsulot haqida")}</h3>
              <p className="text-sm text-muted-foreground/90 leading-relaxed font-medium">{product.description}</p>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/30  rounded-xl border border-border/50 ">
              <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">{t("Sotuvda mavjud:")}</h3>
              <p className="text-sm text-muted-foreground/90 leading-relaxed font-medium">{product.stock > 0 ? `${product.stock} ${t("dona")}` : t("Sotuvda yo'q")}</p>
            </div>

          </div>
          <div className="border"></div>
          <Button className="w-100 inline-flex text-lg py-6 rounded-2xl cursor-pointer disabled:text-primary-500"
            disabled={product.stock === 0}>{t("Savatga qo'shish")}
          </Button>

        </div>
      </div>

      <div className="border mt-15 mb-12"></div>


      <div className="mb-10">
        <h1 className="text-2xl font-bold mb-8">{t("Mijozlar sharhlari")}</h1>

      </div>
    </div >
  );
};

export default ProductDetails;