import { createFileRoute } from "@tanstack/react-router";
import { countries } from "../../data/countriesData";
import { z } from "zod";

const searchSchema = z.object({ city: z.string().optional() });

export const Route = createFileRoute("/countries/$countryName")({
  component: RouteComponent,
  validateSearch: searchSchema,
  loaderDeps: ({ search: { city } }) => ({ city }),
  loader: async ({ params }) => {
    return {
      countryName: params.countryName,
    };
  },
});

function RouteComponent() {
  const { city } = Route.useSearch();
  const { countryName } = Route.useLoaderData();

  if (city) {
    return (
      <div className="mt-10 w-7xl m-auto" id="city-page-render">
        {countries
          .filter((country) => country.city === city)
          .map((country) => (
            <div key={country.id} className="columns-sm gap-4">
              {country.imageUrl?.map((url) => (
                <img
                  key={url}
                  src={url}
                  className="aspect-auto rounded-xl mb-4"
                />
              ))}
            </div>
          ))}
      </div>
    );
  }

  return (
    <div className="mt-10 w-7xl m-auto" id="default-page-render">
      {countries
        .filter((country) => country.name === countryName)
        .map((country) => (
          <div key={country.id} className="columns-sm gap-4">
            {country.imageUrl?.map((url) => (
              <img
                key={url}
                src={url}
                className="aspect-auto rounded-xl mb-4"
              />
            ))}
          </div>
        ))}
    </div>
  );
}
