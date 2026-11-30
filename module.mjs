// @ts-check
import { appRoot } from "@prisma/composer";
import nodejsService from "./service.mjs";

export default appRoot("dylan", ({ provision }) => {
  provision(nodejsService);
});
