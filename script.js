// 숫자를 포맷하는 헬퍼 함수 (예: 1234567 -> 1,234,567)
function formatNumber(num) {
    if (isNaN(num) || num === null) return '';
    return Math.round(num).toLocaleString('ko-KR');
}

// 포맷된 숫자 문자열을 순수 숫자로 변환 (예: "1,234,567" -> 1234567)
function parseNumber(str) {
    if (typeof str !== 'string') return str;
    return parseInt(str.replace(/,/g, ''), 10);
}

// 초기값 설정 함수 (페이지 로드 시 한 번 실행)
function initializeValues() {
    // 모든 input 필드에 초기값을 할당하고 포맷팅
    //document.getElementById('appraisalValue').value = formatNumber(262000000);
    //document.getElementById('purchasePrice').value = formatNumber(230000000);
    //document.getElementById('salePrice').value = formatNumber(260000000);
    //document.getElementById('acquisitionTax').value = formatNumber(2530000); // 사용자 입력 가능
    
    //document.getElementById('auctionLoan').value = formatNumber(132200000); // 사용자 입력 가능
    //document.getElementById('bidDeposit').value = formatNumber(97800000); // 사용자 입력 가능
    
    // 계산 함수를 호출하여 나머지 셀 값들을 채움
    calculate();
}

// 모든 계산을 수행하는 함수
function calculate() {
    // 1. 입력 필드에서 값 가져오기 (포맷 제거 후 숫자로 변환)
    const appraisalValue = parseNumber(document.getElementById('appraisalValue').value);
    const purchasePrice = parseNumber(document.getElementById('purchasePrice').value);
    const salePrice = parseNumber(document.getElementById('salePrice').value);

    //acquisitionTax ok
    const legalFee = parseNumber(document.getElementById('legalFee').value);
    //brokerageFee ok
    const maintenanceFee = parseNumber(document.getElementById('maintenanceFee').value);
    const cleaningFee = parseNumber(document.getElementById('cleaningFee').value);
    const unpaidManagementFee = parseNumber(document.getElementById('unpaidManagementFee').value);
    //interest -> autionLoan * 0.043 ok
    //loanRepayment ok
    const evictionFee = parseNumber(document.getElementById('evictionFee').value);
    //totalExpenses ok

    //marketDifference
    //expenseDeduction
    //taxBase
    //incomeTax
    //localTax
    //totalOverallExpenses
    //netProfit

    //auctionLoan
    //bidDeposit
    //totalInvestment
    //cashInput

    const acquisitionTax = purchasePrice * 0.011;
    document.getElementById('acquisitionTax').textContent = formatNumber(acquisitionTax);

    const brokerageFee = salePrice * 0.004 + 300000;
    document.getElementById('brokerageFee').textContent = formatNumber(brokerageFee);
    
    const auctionLoan = appraisalValue * 0.6 - 25000000;
    document.getElementById('auctionLoan').textContent = formatNumber(auctionLoan);

    const interest = auctionLoan * 0.043 / 12 * 6;
    document.getElementById('interest').textContent = formatNumber(interest);

    const loanRepayment = auctionLoan * 0.002;
    document.getElementById('loanRepayment').textContent = formatNumber(loanRepayment);

    const totalExpenses = acquisitionTax + legalFee + brokerageFee + maintenanceFee +
                          cleaningFee + unpaidManagementFee + interest + loanRepayment + evictionFee;
    document.getElementById('totalExpenses').textContent = formatNumber(totalExpenses);

    const marketDifference = salePrice - purchasePrice;
    document.getElementById('marketDifference').textContent = formatNumber(marketDifference);

    // 5. 비용공제
    const expenseDeduction = totalExpenses - evictionFee;
    document.getElementById('expenseDeduction').textContent = formatNumber(expenseDeduction);

    // 6. 과세표준 (B21) = 시세차액 - 비용공제
    const taxBase = marketDifference - expenseDeduction;
    document.getElementById('taxBase').textContent = formatNumber(taxBase);

    // 7. 소득세(양도세) (B22) = 과세표준 * 15%
    const incomeTaxRate = 0.15; // 15%
    const incomeTax = taxBase * incomeTaxRate - 1260000;
    document.getElementById('incomeTax').textContent = formatNumber(incomeTax);

    // 8. 지방세 (B23) = 소득세(양도세) * 10% (소득세의 10%)
    const localTaxRate = 0.10; // 소득세의 10%
    const localTax = incomeTax * localTaxRate;
    document.getElementById('localTax').textContent = formatNumber(localTax);

    // 9. 총비용 (B24) = 비용합계 + 소득세 + 지방세
    const totalOverallExpenses = totalExpenses + incomeTax + localTax;
    document.getElementById('totalOverallExpenses').textContent = formatNumber(totalOverallExpenses);

    // 10. 순수익 (B25) = 시세차액 - 총비용
    const netProfit = marketDifference - totalOverallExpenses;
    document.getElementById('netProfit').textContent = formatNumber(netProfit);

    // (B27)

    // (B28)
    const bidDeposit = purchasePrice - auctionLoan;
    document.getElementById('bidDeposit').textContent = formatNumber(bidDeposit);

    // 11. 투자소계 (B29) = 경락자금대출 + 입찰보증금 + 전금
    const totalInvestment = auctionLoan + bidDeposit;
    document.getElementById('totalInvestment').textContent = formatNumber(totalInvestment);

    const cashInput = bidDeposit + totalExpenses;
    document.getElementById('cashInput').textContent = formatNumber(cashInput);
}

// 페이지 로드 완료 시 초기화 함수 호출
document.addEventListener('DOMContentLoaded', initializeValues);
