import { useEffect, useState } from "react";
import { sortOpt, statusOpt, typeOpt } from "../constants";
import Select from "./Select";
import SubmitButton from "./SubmitButton";
import { useDispatch } from "react-redux";
import { setError, setJobs, setLoading } from "../app/slices/jobSlice";
import api from "../utils/api";

const Filter = () => {
  const dispatch = useDispatch();

  const [text, setText] = useState();
  const [status, setStatus] = useState();
  const [type, setType] = useState();
  const [sort, setSort] = useState();
  const [debouncedText, setDebouncedText] = useState();

  //*DEBOUNCE
  useEffect(() => {
    if (text === undefined) return;
    const timer = setTimeout(() => setDebouncedText(text), 500);

    return () => clearTimeout(timer);
  }, [text]);

  useEffect(() => {
    const sortParam =
      sort === "a-z" || sort === "z-a"
        ? "company"
        : sort === "Most Recent" || sort === "Oldest"
        ? "date"
        : undefined;

    const orderParam =
      sort === "a-z"
        ? "asc"
        : sort === "z-a"
        ? "desc"
        : sort === "Most Recent"
        ? "desc"
        : sort === "Oldest"
        ? "asc"
        : undefined;

    const params = {
      q: text,
      _sort: sortParam,
      _order: orderParam,
      type: type || undefined,
      status: status || undefined,
    };

    dispatch(setLoading());

    api
      .get("/jobs", { params })
      .then((res) => dispatch(setJobs(res.data)))
      .catch((err) => dispatch(setError(err.message)));
  }, [debouncedText, sort, type, status]);

  const handleReset = (e) => {
    e.preventDefault();

    //reset the states
    setText();
    setStatus();
    setType();
    setSort();
    setDebouncedText();

    //reset the inputs
    e.target.reset();
  };

  return (
    <div className="filter-sec">
      <h2>Filter Jobs</h2>

      <form onSubmit={handleReset}>
        <div>
          <label>Search</label>
          <input type="text" onChange={(e) => setText(e.target.value)} />
        </div>
        <Select
          label="Status"
          options={statusOpt}
          handleChange={(e) => setStatus(e.target.value)}
        />
        <Select
          label="Type"
          options={typeOpt}
          handleChange={(e) => setType(e.target.value)}
        />
        <Select
          label="Sort"
          options={sortOpt}
          handleChange={(e) => setSort(e.target.value)}
        />

        <div>
          <SubmitButton text={"Reset Filters"} />
        </div>
      </form>
    </div>
  );
};

export default Filter;
