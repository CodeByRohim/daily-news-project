"use client";
import { MailIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

import { Button } from "@/components/ui/button";
const NewsLetter = () => {
  return (
    <div className="mt-8">
      {/* <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <CardDescription>
            Update your profile information below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* <form id="form-rhf-input" onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="username"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-input-username">
                      Username
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-input-username"
                      aria-invalid={fieldState.invalid}
                      placeholder="shadcn"
                      autoComplete="username"
                    />
                    <FieldDescription>
                      This is your public display name. Must be between 3 and 10
                      characters. Must only contain letters, numbers, and
                      underscores.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form> 
        </CardContent>
        <CardFooter>
          <div >
            <Button type="button" variant="outline" onClick={() => form.reset()}>
              Reset
            </Button>
            <Button type="submit" form="form-rhf-input">
              Save
            </Button>
          </div>
        </CardFooter>
      </Card> */}

      <section className="bg-gray-800 text-white dark:bg-gray-800 dark:text-white py-12 rounded">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">Stay Updated</h2>
          <p className="mt-4 text-lg">
            Subscribe to our newsletter and get the latest updates directly in
            your inbox.
          </p>

          {/* Subscription Form */}
          <form className="mt-8 sm:max-w-sm mx-auto sm:flex sm:justify-center">
            <div className="flex-1 sm:flex-shrink-0">
              {/* <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:w-64 dark:bg-gray-800 dark:text-white dark:border-gray-600"
              required
            /> */}
              <InputGroup>
                <InputGroupInput type="email" placeholder="Enter your email" />
                <InputGroupAddon>
                  <MailIcon />
                </InputGroupAddon>
              </InputGroup>
            </div>
            <div className="mt-4 sm:mt-0 sm:ml-4">
              <Button className="w-full sm:w-auto dark:bg-primary dark:hover:bg-primary/90">
                Subscribe
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
export default NewsLetter;
