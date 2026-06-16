import React from "react";
import img from "./assets/Link.png";
import InputLabel from "@mui/material/InputLabel";
import NativeSelect from "@mui/material/NativeSelect";
import FormControl from "@mui/material/FormControl";
const id = "demo-simple-select";
import Button from "@mui/material/Button";

export default function Headers() {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 20px",}}>
      <img src={img} alt="Link" />
      <div className=" hidden lg:flex gap-4">
        <FormControl>
          <InputLabel variant="standard" htmlFor={`${id}-select`}>
            Home
          </InputLabel>
          <NativeSelect
            defaultValue={30}
            inputProps={{
              name: "age",
              id: `${id}-select`,
            }}
          >
            <option value={10}>Home</option>
            <option value={20}>Twenty</option>
            <option value={30}>Home</option>
          </NativeSelect>
        </FormControl>

        <FormControl>
          <InputLabel variant="standard" htmlFor={`${id}-select`}>
            Tours
          </InputLabel>
          <NativeSelect
            defaultValue={30}
            inputProps={{
              name: "Tours",
              id: `${id}-select`,
            }}
          >
            <option value={10}>Ten</option>
            <option value={20}>Twenty</option>
            <option value={30}>Tours</option>
          </NativeSelect>
        </FormControl>

        <FormControl>
          <InputLabel variant="standard" htmlFor={`${id}-select`}>
            Destinations
          </InputLabel>
          <NativeSelect
            defaultValue={30}
            inputProps={{
              name: "Destinations",
              id: `${id}-select`,
            }}
          >
            <option value={10}>Ten</option>
            <option value={20}>Twenty</option>
            <option value={30}>Destinations</option>
          </NativeSelect>
        </FormControl>

        <FormControl>
          <InputLabel variant="standard" htmlFor={`${id}-select`}>
            Activities
          </InputLabel>
          <NativeSelect
            defaultValue={30}
            inputProps={{
              name: "Activities",
              id: `${id}-select`,
            }}
          >
            <option value={10}>Ten</option>
            <option value={20}>Twenty</option>
            <option value={30}>Activities</option>
          </NativeSelect>
        </FormControl>

        <FormControl>
          <InputLabel variant="standard" htmlFor={`${id}-select`}>
            Hotel
          </InputLabel>
          <NativeSelect
            defaultValue={30}
            inputProps={{
              name: "Hotel",
              id: `${id}-select`,
            }}
          >
            <option value={10}>Ten</option>
            <option value={20}>Twenty</option>
            <option value={30}>Hotel</option>
          </NativeSelect>
        </FormControl>

        <FormControl>
          <InputLabel variant="standard" htmlFor={`${id}-select`}>
            Rental
          </InputLabel>
          <NativeSelect
            defaultValue={30}
            inputProps={{
              name: "age",
              id: `${id}-select`,
            }}
          >
            <option value={10}>Ten</option>
            <option value={20}>Twenty</option>
            <option value={30}>Rental</option>
          </NativeSelect>
        </FormControl>
        <FormControl>
          <InputLabel variant="standard" htmlFor={`${id}-select`}>
            Tickets
          </InputLabel>
          <NativeSelect
            defaultValue={30}
            inputProps={{
              name: "age",
              id: `${id}-select`,
            }}
          >
            <option value={10}>Ten</option>
            <option value={20}>Twenty</option>
            <option value={30}>Tickets</option>
          </NativeSelect>
        </FormControl>
        <FormControl>
          <InputLabel variant="standard" htmlFor={`${id}-select`}>
            Pages
          </InputLabel>
          <NativeSelect
            defaultValue={30}
            inputProps={{
              name: "age",
              id: `${id}-select`,
            }}
          >
            <option value={10}>Ten</option>
            <option value={20}>Twenty</option>
            <option value={30}>Pages</option>
          </NativeSelect>
        </FormControl>
        <FormControl>
          <InputLabel variant="standard" htmlFor={`${id}-select`}>
            Blog
          </InputLabel>
          <NativeSelect
            defaultValue={30}
            inputProps={{
              name: "age",
              id: `${id}-select`,
            }}
          >
            <option value={10}>Ten</option>
            <option value={20}>Twenty</option>
            <option value={30}>Blog</option>
          </NativeSelect>
        </FormControl>
      </div>
      <Button variant="contained">Signin</Button>
    </div>
  );
}
