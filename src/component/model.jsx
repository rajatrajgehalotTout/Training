function Model() {
  return (
    <>
      <div className="box-border rounded-xs border-solid size-auto h-auto bg-slate-400 m-[10px] p-[20px] flex flex-col">
        <div className="model">
          <div className="model-header">
            <h2>Model Header</h2>
          </div>
          <div className="model-content">
            <p>Model Content</p>
          </div>
          <div className="model-footer">
            <button>Close</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Model;
