import {
  PortfolioVisualizer,
  type TPortfolioNode,
} from './portfolio-visualizer.react'

const SAMPLE_DATA: TPortfolioNode = {
  id: 'portfolio',
  name: 'Portfolio',
  value: 300000,
  children: [
    {
      id: 'stocks',
      name: 'Stocks',
      value: 100000,
      children: [
        { id: 'aapl', name: 'AAPL', value: 30000 },
        { id: 'googl', name: 'GOOGL', value: 25000 },
        { id: 'msft', name: 'MSFT', value: 20000 },
        { id: 'amzn', name: 'AMZN', value: 25000 },
      ],
    },
    {
      id: 'commodities',
      name: 'Commodities',
      value: 100000,
      children: [
        {
          id: 'metals',
          name: 'Metals',
          value: 50000,
          children: [
            { id: 'gold', name: 'Gold', value: 30000 },
            { id: 'silver', name: 'Silver', value: 20000 },
          ],
        },
        { id: 'oil', name: 'Oil', value: 25000 },
        { id: 'gas', name: 'Gas', value: 25000 },
      ],
    },
    {
      id: 'treasuries',
      name: 'Treasuries',
      value: 100000,
      children: [
        {
          id: 'usa',
          name: 'USA',
          value: 60000,
          children: [
            { id: 'usa-20y', name: '20 Year Bonds', value: 35000 },
            { id: 'usa-10y', name: '10 Year Bonds', value: 25000 },
          ],
        },
        {
          id: 'uk',
          name: 'UK',
          value: 40000,
          children: [
            { id: 'uk-20y', name: '20 Year Gilts', value: 25000 },
            { id: 'uk-10y', name: '10 Year Gilts', value: 15000 },
          ],
        },
      ],
    },
  ],
}

export function PortfolioVisualizerExample() {
  return <PortfolioVisualizer data={SAMPLE_DATA} />
}

export default PortfolioVisualizerExample
