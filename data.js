
// CHAPTER SIX STUDY NOTES

const topics = [
    {
        title: "6.1 Goals of Macroeconomics",
        content: `
            <p class="definition">
                Macroeconomics studies the behaviour and performance
                of an economy as a whole.
            </p>

            <h4>Main goals</h4>
            <ul>
                <li><b>Economic growth:</b> Increasing production of goods and services.</li>
                <li><b>Full employment:</b> Helping people who want to work find jobs.</li>
                <li><b>Price stability:</b> Avoiding continuous and excessive increases in prices.</li>
                <li><b>Reducing deficits:</b> Maintaining sustainable public finances.</li>
                <li><b>Fair income distribution:</b> Improving the distribution of economic welfare.</li>
            </ul>
        `
    },

    {
        title: "6.2 National Income Accounting",
        content: `
            <p class="definition">
                National Income Accounting is a systematic method
                of measuring a country's total output, income and
                expenditure during a particular period.
            </p>

            <h4>Importance</h4>
            <ul>
                <li>Measures economic performance.</li>
                <li>Helps identify economic growth.</li>
                <li>Supports government economic planning.</li>
                <li>Helps compare economic performance over time.</li>
            </ul>

            <h4>GDP</h4>
            <p>
                Gross Domestic Product is the total market value
                of all currently produced final goods and services
                within a country's geographical boundaries during
                a given period.
            </p>

            <h4>GNP</h4>
            <p>
                Gross National Product is the total value of final
                goods and services produced by a country's
                domestically owned factors of production.
            </p>

            <p class="definition">
                GNP = GDP + Net Factor Income from Abroad
            </p>
        `
    },

    {
        title: "6.2.1 GDP Measurement Approaches",
        content: `
            <h4>1. Product Approach</h4>
            <p>
                Measures GDP by adding the value of final goods
                and services produced in an economy.
            </p>

            <p class="definition">
                Value Added = Value of Output - Cost of Intermediate Inputs
            </p>

            <h4>2. Expenditure Approach</h4>
            <p>
                Measures GDP by adding spending on final goods
                and services.
            </p>

            <ul>
                <li>C = Consumption</li>
                <li>I = Investment</li>
                <li>G = Government Purchases</li>
                <li>X = Exports</li>
                <li>M = Imports</li>
            </ul>

            <p class="definition">
                GDP = C + I + G + (X - M)
            </p>

            <h4>3. Income Approach</h4>
            <p>
                Measures GDP by adding incomes generated through
                production, such as wages, rent, interest and profit.
            </p>

            <p class="definition">
                GDP = Wages + Rent + Interest + Profits
                + Indirect Business Taxes + Depreciation
                - Subsidies - Transfer Payments
            </p>
        `
    },

    {
        title: "6.2.2 Other Income Accounts",
        content: `
            <ul>
                <li><b>NNP:</b> Net National Product.</li>
                <li><b>NI:</b> National Income.</li>
                <li><b>PI:</b> Personal Income.</li>
                <li><b>DI:</b> Disposable Income.</li>
            </ul>

            <p class="definition">
                NNP = GNP - Depreciation
            </p>

            <p class="definition">
                NI = NNP - Indirect Business Tax
            </p>

            <p class="definition">
                DI = PI - Personal Taxes
            </p>

            <p>
                Disposable income is the income remaining after
                personal taxes. It can be used for consumption
                or saving.
            </p>
        `
    },

    {
        title: "6.3 Nominal and Real GDP",
        content: `
            <h4>Nominal GDP</h4>
            <p>
                Nominal GDP measures the value of final goods
                and services using current-year prices.
            </p>

            <h4>Real GDP</h4>
            <p>
                Real GDP measures current production using
                prices from a selected base year.
            </p>

            <h4>Main differences</h4>
            <ul>
                <li>Nominal GDP uses current-year prices.</li>
                <li>Real GDP uses base-year prices.</li>
                <li>Real GDP removes the effect of price changes.</li>
                <li>Real GDP is useful for comparing actual production over time.</li>
            </ul>
        `
    },

    {
        title: "6.4 GDP Deflator and CPI",
        content: `
            <h4>GDP Deflator</h4>
            <p>
                The GDP deflator measures the overall price level
                of all domestically produced final goods and services.
            </p>

            <p class="definition">
                GDP Deflator = (Nominal GDP / Real GDP) x 100
            </p>

            <h4>Consumer Price Index (CPI)</h4>
            <p>
                CPI measures the average change in prices paid
                by consumers for a representative fixed basket
                of goods and services.
            </p>

            <p class="definition">
                CPI = (Current Basket Cost / Base-Year Basket Cost) x 100
            </p>

            <h4>Difference</h4>
            <ul>
                <li>GDP deflator covers domestic final production.</li>
                <li>CPI covers goods and services in a consumer basket.</li>
                <li>CPI can include imported consumer goods.</li>
            </ul>
        `
    },

    {
        title: "6.5 The Business Cycle",
        content: `
            <p class="definition">
                A business cycle is the recurrent rise and fall
                in overall economic activity.
            </p>

            <h4>Four phases</h4>
            <ul>
                <li><b>Peak:</b> The economy reaches a high level of activity.</li>
                <li><b>Recession:</b> Output and economic activity decline.</li>
                <li><b>Trough:</b> The lowest point of the business cycle.</li>
                <li><b>Recovery:</b> Production and income begin to increase again.</li>
            </ul>
        `
    },

    {
        title: "6.6.1 Unemployment",
        content: `
            <p class="definition">
                Unemployment refers to people who do not have jobs
                but are actively searching for work.
            </p>

            <h4>Types of unemployment</h4>
            <ul>
                <li><b>Frictional:</b> Temporary unemployment when changing or searching for jobs.</li>
                <li><b>Structural:</b> A mismatch between workers' skills and available jobs.</li>
                <li><b>Cyclical:</b> Unemployment caused by weak economic activity.</li>
            </ul>

            <p class="definition">
                Labour Force = Employed + Unemployed
            </p>

            <p class="definition">
                Unemployment Rate =
                (Unemployed / Labour Force) x 100
            </p>

            <p class="definition">
                Natural Unemployment = Frictional + Structural
            </p>
        `
    },

    {
        title: "6.6.2 Inflation",
        content: `
            <p class="definition">
                Inflation is a sustained increase in the general
                price level of goods and services.
            </p>

            <h4>Types of inflation</h4>
            <ul>
                <li><b>Demand-pull inflation:</b> Aggregate demand increases faster than the economy's ability to supply goods and services.</li>
                <li><b>Cost-push inflation:</b> Production costs increase or aggregate supply declines.</li>
            </ul>

            <p class="definition">
                Inflation Rate =
                [(Current Index - Previous Index) / Previous Index] x 100
            </p>
        `
    },

    {
        title: "6.6.3 Trade and Budget Deficits",
        content: `
            <h4>Budget Deficit</h4>
            <p>
                A budget deficit occurs when government spending
                is greater than government revenue.
            </p>

            <h4>Budget Surplus</h4>
            <p>
                A budget surplus occurs when government revenue
                is greater than government spending.
            </p>

            <h4>Trade Deficit</h4>
            <p>
                A trade deficit occurs when the value of imports
                is greater than the value of exports.
            </p>

            <p class="definition">
                Net Exports = Exports - Imports
            </p>
        `
    },

    {
        title: "6.7 Macroeconomic Policy Instruments",
        content: `
            <h4>Monetary Policy</h4>
            <p>
                Monetary policy involves controlling the money
                supply, credit and interest rates to influence
                economic activity. It is commonly administered
                by the central bank.
            </p>

            <ul>
                <li><b>Expansionary policy:</b> May lower interest rates or increase money supply during recession.</li>
                <li><b>Contractionary policy:</b> May raise interest rates or restrain money growth to reduce inflationary pressure.</li>
            </ul>

            <h4>Fiscal Policy</h4>
            <p>
                Fiscal policy uses government spending, taxation
                and borrowing to influence economic activity.
            </p>

            <ul>
                <li>Allocation</li>
                <li>Distribution</li>
                <li>Stabilization</li>
                <li>Development</li>
            </ul>
        `
    }
];


// IMPORTANT FORMULAS

const formulas = [
    {
        name: "Gross National Product",
        formula: "GNP = GDP + NFI"
    },
    {
        name: "Net National Product",
        formula: "NNP = GNP - Depreciation"
    },
    {
        name: "GDP Expenditure",
        formula: "GDP = C + I + G + (X - M)"
    },
    {
        name: "GDP Deflator",
        formula: "(Nominal GDP / Real GDP) x 100"
    },
    {
        name: "Consumer Price Index",
        formula: "(Current Basket Cost / Base-Year Cost) x 100"
    },
    {
        name: "Unemployment Rate",
        formula: "(Unemployed / Labour Force) x 100"
    },
    {
        name: "Inflation Rate",
        formula: "[(Current Index - Previous Index) / Previous Index] x 100"
    },
    {
        name: "Trade Balance",
        formula: "Exports - Imports"
    },
    {
        name: "Disposable Income",
        formula: "DI = PI - Personal Taxes"
    },
    {
        name: "Natural Unemployment",
        formula: "Frictional + Structural"
    }
];


// PRACTICE EXAMINATION QUESTIONS

const questions = [
    {
        question: "What does macroeconomics study?",
        options: [
            "Individual households only",
            "The economy as a whole",
            "One business only",
            "One product only"
        ],
        answer: 1,
        explanation: "Macroeconomics studies the overall economy."
    },

    {
        question: "What does GDP stand for?",
        options: [
            "General Domestic Price",
            "Gross Domestic Product",
            "Government Development Plan",
            "General Development Production"
        ],
        answer: 1,
        explanation: "GDP means Gross Domestic Product."
    },

    {
        question: "GDP measures production within:",
        options: [
            "A country's geographical boundaries",
            "Only foreign countries",
            "Only households",
            "Only government offices"
        ],
        answer: 0,
        explanation: "GDP is based on the location of production."
    },

    {
        question: "Which formula represents GNP?",
        options: [
            "GDP - NFI",
            "GDP + NFI",
            "GDP x NFI",
            "GDP / NFI"
        ],
        answer: 1,
        explanation: "GNP = GDP + Net Factor Income from Abroad."
    },

    {
        question: "Which is an expenditure component of GDP?",
        options: [
            "Consumption",
            "Rainfall",
            "Population",
            "Temperature"
        ],
        answer: 0,
        explanation: "Consumption is one component of expenditure GDP."
    },

    {
        question: "Real GDP uses:",
        options: [
            "Current-year prices",
            "Base-year prices",
            "Import prices only",
            "No prices"
        ],
        answer: 1,
        explanation: "Real GDP uses base-year prices."
    },

    {
        question: "What does CPI measure?",
        options: [
            "Consumer price changes",
            "Government employment",
            "Exports only",
            "National population"
        ],
        answer: 0,
        explanation: "CPI measures changes in the cost of a consumer basket."
    },

    {
        question: "What is the lowest point of a business cycle?",
        options: [
            "Peak",
            "Recovery",
            "Trough",
            "Expansion"
        ],
        answer: 2,
        explanation: "The trough is the lowest point."
    },

    {
        question: "Which unemployment results from a mismatch of skills?",
        options: [
            "Structural",
            "Cyclical",
            "Frictional",
            "Temporary"
        ],
        answer: 0,
        explanation: "Structural unemployment results from a mismatch of skills or location."
    },

    {
        question: "What is inflation?",
        options: [
            "A continuous fall in prices",
            "A sustained increase in the general price level",
            "An increase in employment",
            "A decrease in population"
        ],
        answer: 1,
        explanation: "Inflation is a sustained increase in the general price level."
    },

    {
        question: "Demand-pull inflation occurs when:",
        options: [
            "Aggregate demand rises faster than supply capacity",
            "Demand falls",
            "Production costs always fall",
            "Exports become zero"
        ],
        answer: 0,
        explanation: "Demand-pull inflation is caused by excessive aggregate demand."
    },

    {
        question: "A budget deficit occurs when:",
        options: [
            "Revenue exceeds expenditure",
            "Government expenditure exceeds revenue",
            "Exports exceed imports",
            "Saving increases"
        ],
        answer: 1,
        explanation: "A budget deficit means spending exceeds revenue."
    },

    {
        question: "What is a trade deficit?",
        options: [
            "Exports exceed imports",
            "Imports exceed exports",
            "Exports equal imports",
            "No international trade"
        ],
        answer: 1,
        explanation: "A trade deficit occurs when imports exceed exports."
    },

    {
        question: "Who commonly administers monetary policy?",
        options: [
            "Central bank",
            "Individual students",
            "Retail shops",
            "Farmers"
        ],
        answer: 0,
        explanation: "Monetary policy is commonly administered by the central bank."
    },

    {
        question: "Fiscal policy mainly uses:",
        options: [
            "Government spending and taxation",
            "Weather forecasting",
            "Population counting",
            "Private shopping"
        ],
        answer: 0,
        explanation: "Fiscal policy uses government spending, taxation and borrowing."
    }
];
