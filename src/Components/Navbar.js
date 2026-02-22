import React, { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { getCartTotal } from "../Store/cartSlice";
import { setSearchQuery } from "../Store/filterSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCartTotal());
  });
  const { totalQuantity } = useSelector((state) => state.cart);
  const { searchQuery } = useSelector((state) => state.filter);

  const handleSearch = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  return (
    <div className=" flex flex-col sm:flex-row justify-between bg-slate-500 px-4 sm:px-20 py-3 text-white gap-4">
      <div className="flex justify-between items-center w-full sm:w-auto">
        <Link to={"/"} className=" text-3xl lg:text-4xl font-semibold">
          TeeRex
        </Link>
        <div className="sm:hidden flex gap-4 items-center">
            <Link to={"/cart"} className="flex text-3xl font-medium relative">
                <FaShoppingCart />
                {totalQuantity > 0 && (
                    <span className=" text-sm text-white bg-orange-600 px-1.5 pb-0.5 rounded-full font-semibold absolute left-[55%] top-[-32%] ">
                    {totalQuantity}
                    </span>
                )}
            </Link>
        </div>
      </div>

      <div className="flex flex-1 max-w-md items-center bg-slate-400 rounded-md px-3 py-1 mx-0 sm:mx-8">
        <input
          type="text"
          placeholder="Search products..."
          className="bg-transparent border-none outline-none text-white placeholder-slate-200 w-full"
          value={searchQuery}
          onChange={handleSearch}
        />
        <FaSearch className="text-slate-200" />
      </div>

      <div className="hidden sm:flex gap-8 items-center">
        <NavLink to={"/"} className="text-xl">
          Products
        </NavLink>
        <Link to={"/cart"} className="flex text-3xl sm:text-[2rem] font-medium relative">
          <FaShoppingCart />
          {totalQuantity > 0 ? (
            <span className=" text-sm text-white bg-orange-600 px-1.5 pb-0.5 rounded-full font-semibold absolute left-[55%] top-[-32%] ">
              {totalQuantity}
            </span>
          ) : (
            ""
          )}
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
