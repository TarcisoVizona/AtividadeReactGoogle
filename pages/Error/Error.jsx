
function Error() {
  let url = window.location.pathname;
  return (
    <div className="flex justify-center items-start pt-50">
      <div className="flex flex-col gap-5">
        <img
          className="w-40"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/3840px-Google_2015_logo.svg.png"
          alt=""
        />
        <div>
          <p className="text-gray-500">
            <span className="font-bold text-black">404.</span> That's an error.
          </p>
        </div>
        <div>
          <p>
            The requested URL<span>{url}</span> was not found on this server.
          </p>
          <p className="text-gray-500">That's all we know.</p>
        </div>
      </div>
      <div className="ml-5">
        <img
          className="w-40"  
          src="https://media.tenor.com/KLM8keUQpSwAAAAj/google-error404robot-error404.gif"
          alt=""
        />
      </div>
    </div>
  );
}

export default Error;
