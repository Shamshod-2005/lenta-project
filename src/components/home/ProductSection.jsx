import { categoryApi, productApi } from '@/serveces/api';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Card, CardFooter, CardHeader } from '../ui/card';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';


const ProductSection = () => {
    const { t } = useTranslation();

    const navigate = useNavigate();

    // filter qilish uchun hooklar

    const [search, setSearch] = useState("");
    const [selectCategory, setSelectCategory] = useState("all");
    const [sortProduct, setSortProduct] = useState("");


    //Kategoriyalarni apidan olib kelish
    const { data: category, isError, isLoading } = useQuery({
        queryKey: ["categories"],
        queryFn: categoryApi.getCategories,
    })

    //mahsulotlarni apidan olib kelish
    const { data: products } = useQuery({
        queryKey: ["products", search, selectCategory, sortProduct],
        queryFn: () => productApi.getProducts({ productName: search, categoryId: selectCategory, sort: sortProduct }),
    })


    return (
        <div id='products' className='scroll-mt-15'>
            <div className='container mx-auto px-4'>

                {/* Kategoriyalar               */}
                <h1 className='font-bold text-2xl mt-14'>{t("Kategoriyalar")}</h1>

                <div className='grid grid-cols-6 gap-5'>
                    {category?.map((item) => (
                        <div key={item.id} className='mt-8'>
                            <Card onClick={() => setSelectCategory(item.id)} className={`gap-1 overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-0 pb-4
                  ${selectCategory === item.id
                                    ? "border-2 border-primary"
                                    : "border border-gray-200"}
                      `}>
                                <div className="h-50 w-full overflow-hidden">
                                    {item.img_url ? (
                                        <img
                                            src={item.img_url}
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className='w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300'>
                                            <span className="text-5xl font-bold text-primary ">
                                                {item.name?.charAt(0)}
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <CardHeader className="w-full p-2">
                                    <div className="">
                                        <h1 className="font-bold text-lg">{item.name}</h1>
                                        <p className='pt-2 text-sm text-foreground/50'>{item.description}</p>
                                    </div>
                                </CardHeader>
                            </Card>
                        </div>
                    )
                    )}
                </div>

                {/* Mahsulotlarni filter qilish */}

                <div className='mt-5 flex flex-col gap-4 items-center'>

                    <h1 className='font-bold text-3xl'>{t("Barcha kerakli narsalar bitta joyda")}</h1>
                    <p>{t("Eng sara mahsulotlarni qulay narxlarda xarid qiling")}</p>

                    <div className='flex gap-5'>
                        <Input placeholder={t("Mahsulotlarni qidirish")} onChange={(e) => setSearch(e.target.value)} value={search}></Input>

                        <Select onValueChange={(value) => setSelectCategory(value)} value={selectCategory} >
                            <SelectTrigger className="w-full max-w-48">
                                <SelectValue placeholder={t("Barcha kategoriyalar")} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectItem value="all">{t("Barcha kategoriyalar")}</SelectItem>

                                    {
                                        category?.map((item) => (
                                            <div key={item.id}>
                                                <SelectItem value={item.id}>{item.name}</SelectItem>
                                            </div>
                                        ))
                                    }

                                </SelectGroup>
                            </SelectContent>
                        </Select>

                        <Select onValueChange={(value) => setSortProduct(value)} value={sortProduct}>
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

                </div>

                {/* Mahsulotlar */}
                <h1 className='font-bold text-2xl mt-8'>{t("Mahsulotlar")}</h1>
                <div className='grid grid-cols-4 gap-5'>
                    {products?.map((item) => (
                        <div key={item.id}>
                            <Card className='overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-0 pb-4'>
                                <div className='h-50 w-full overflow-hidden' onClick={() => navigate(`/product/${item.id}`)}>
                                    {item.img_url ? (
                                        <img
                                            src={item.img_url}
                                            alt={item.name}
                                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105 cursor-pointer"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300">
                                            <span className="text-5xl font-bold text-primary cursor-pointer">
                                                {item.name?.charAt(0)}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <CardHeader className="p-4 space-y-1">
                                    <h1 className='text-lg font-semibold line-clamp-1'>{item.name}</h1>
                                    <p className=''>{item.price}</p>
                                </CardHeader>
                                <CardFooter>
                                    <Button size='lg' className="w-full text-xl">{t("Savatga qo'shish")}</Button>
                                </CardFooter>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ProductSection