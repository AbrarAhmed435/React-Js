import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router";
import PostItem from "./postItem";
import Post from "./Post";
import { useContext } from 'react';
import DataContext from './Context/DataContext';

export default function Home() {
  let i = 1;
  const {items,fetchError,isLoading}=useContext(DataContext);


  return (
    <div>
      <main style={{ paddingBottom: "50px" }}>
        {isLoading && <p>Loading...</p>}
        {!isLoading && fetchError && (
          <p style={{ color: "red" }}> {fetchError}</p>
        )}
        {!isLoading && !fetchError && items.length === 0 && (
          <p>No items found</p>
        )}
        {!isLoading &&
          !fetchError &&
          items.length > 0 &&
          items.map((item) => (
            <div key={item.id}>
              <Link to={"/home/" + item.id} style={{ textDecoration: "none" }}>
                <p className="postitem">{`${item.id}. ${item.name}`}</p>
              </Link>
            </div>
          ))}
      </main>
    </div>
  );
}
