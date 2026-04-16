import { HttpLink } from 'apollo-angular/http';
import { inject } from "@angular/core";
import { provideApollo } from 'apollo-angular'
import { InMemoryCache } from "@apollo/client";
import { HttpHeaders } from "@angular/common/http";

export const apolloProvider = provideApollo(() => {
    const httpLink = inject(HttpLink)
    const uri = "https://jcwk4b2pdfekroj7wjvrnut2mm.appsync-api.eu-north-1.amazonaws.com/graphql"
    const apiKey = "da2-2ekoxskj4bgczmbr3tgayd7chu"

        return {
            link: httpLink.create({
                uri,
                headers: new HttpHeaders().set('x-api-key', apiKey)
            }),
            cache: new InMemoryCache()
        };
})