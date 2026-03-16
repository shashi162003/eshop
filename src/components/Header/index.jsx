const Header = () => {
  return (
    <div class="jumbotron text-center bg-dark text-white ">
      <h1 class="display-4">Welcome! to Store</h1>
      <p class="lead">
        This is your one stop shop for all your shopping need
      </p>
      <hr class="my-4" />
      <p>
        It uses utility classes for typography and spacing to space content out
        within the larger container.
      </p>
  <div className="d-flex justify-content-center gap-3">
  <a className="btn btn-primary" href="#">
    Start Shopping
  </a>

  <a className="btn btn-success" href="#">
    Explore
  </a>
</div>
    </div>
  );
};
export default Header;
