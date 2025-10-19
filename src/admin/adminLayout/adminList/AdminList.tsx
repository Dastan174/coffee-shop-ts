import scss from "./adminList.module.scss";
const AdminList = () => {
  return (
    <div className={scss.container}>
      <h1>Admin List</h1>
      <div className={scss.list}>
        <div className={scss.card}>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiPe_a6tU5ckjz7T8L78xZk_4c8k_lFNp-gg&s"
            alt=""
          />
          <div className={scss.title}>
            <h3>Shawarma</h3>
            <h3>$10</h3>
          </div>
          <div className={scss.btns}>
            <button>Delete</button>
            <button>Edit</button>
          </div>
        </div>
        <div className={scss.card}>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiPe_a6tU5ckjz7T8L78xZk_4c8k_lFNp-gg&s"
            alt=""
          />
          <div className={scss.title}>
            <h3>Shawarma</h3>
            <h3>$10</h3>
          </div>
          <div className={scss.btns}>
            <button>Delete</button>
            <button>Edit</button>
          </div>
        </div>
        <div className={scss.card}>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiPe_a6tU5ckjz7T8L78xZk_4c8k_lFNp-gg&s"
            alt=""
          />
          <div className={scss.title}>
            <h3>Shawarma</h3>
            <h3>$10</h3>
          </div>
          <div className={scss.btns}>
            <button>Delete</button>
            <button>Edit</button>
          </div>
        </div>
        <div className={scss.card}>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiPe_a6tU5ckjz7T8L78xZk_4c8k_lFNp-gg&s"
            alt=""
          />
          <div className={scss.title}>
            <h3>Shawarma</h3>
            <h3>$10</h3>
          </div>
          <div className={scss.btns}>
            <button>Delete</button>
            <button>Edit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminList;
