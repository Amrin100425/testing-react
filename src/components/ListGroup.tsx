import "../css/listgroup.css";
function ListGroup() {
  const items = ["ទំព័រដើម", "សកម្មភាព", "JavaScript", "TypeScript", "Node.js"];
  return (
    <>
      <h1>List Group</h1>
      <div className="btn-lg">
        {items.map((item) => (
          <button
            type="button"
            className="btn btn-secondary dropdown-toggle but"
            key={item}
            onClick={() => alert("You Clicked on " + item)}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
}
export default ListGroup;
