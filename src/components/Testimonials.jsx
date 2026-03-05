import { testimonials } from "../constants";
const Testimonials = () => {
  return (
    <div className="mt-20">
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-8 tracking-wide">
        What people are saying
      </h2>
      <div className="flex flex-wrap">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <div className="p-6 border border-neutral-700 rounded-xl">
              <p className="text-neutral-400 text-md tracking-tight">
                {testimonial.text}
              </p>
              <div className="flex ">
                <img
                  className="w-12 h-12 rounded-full  mt-10 "
                  src={testimonial.image}
                  alt="user"
                />
                <div className="mt-10 ml-4">
                  <span className="text-lg text-neutral-400">
                    {testimonial.user}
                  </span>
                  <p className=" italic text-sm text-neutral-600">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
