import { useEffect } from "react";
import ProductCard from "../Components/ProductCard";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setOriginalData } from "../Store/filterSlice";

const API =
  "https://geektrust.s3.ap-southeast-1.amazonaws.com/coding-problems/shopping-cart/catalogue.json";

const Products = () => {
  const dispatch = useDispatch();
  const { filteredData } = useSelector((state) => state.filter);

  useEffect(() => {
    const getProducts = async (URL) => {
        try {
          const response = await axios.get(URL);
          dispatch(setOriginalData(response.data));
        } catch (error) {
          console.error("Error fetching products:", error);
        }
      };
    getProducts(API);
  }, [dispatch]);

  return (
    <div className="my-8 px-4 sm:px-20">
      <div className="flex flex-wrap gap-5 justify-center">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))
        ) : (
          <p className="text-xl font-medium text-slate-600 mt-20">No products found matching your search.</p>
        )}
      </div>
    </div>
  );
};

export default Products;
