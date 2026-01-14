import {productControllerFindOptions} from '@/client/@tanstack/react-query.gen';
import {useSuspenseQuery} from '@tanstack/react-query';
import {createFileRoute} from '@tanstack/react-router';
import {useState} from 'react';

export const Route = createFileRoute('/')({component: App});

function ProductList({search}: {search: string}) {
  const {data: products} = useSuspenseQuery(
    productControllerFindOptions({
      query: {
        filter: {
          where: {name: {like: search, options: 'i'}},
        },
      },
    }),
  );

  return products.map(p => <div key={p.productId}>{p.name}</div>);
}

function App() {
  const [search, setSearch] = useState('');

  return (
    <div className="min-h-screen">
      <h1 className="text-4xl text-center pt-10">Shop</h1>
      <input
        className="border border-gray-800"
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      {/* <Suspense fallback={<div>Loading...</div>}>
        <ProductList search={search} />
      </Suspense> */}
    </div>
  );
}
