import pytest
import asyncio
from httpx import AsyncClient as HttpxAsyncClient, ASGITransport
from ml_microservice.main import app
from ml_microservice.test_utils import db_session

@pytest.mark.asyncio
async def test_create_dashboard_data(db_session):
    transport = ASGITransport(app=app)
    async with HttpxAsyncClient(transport=transport, base_url="http://testserver") as client:
        response = await client.post("/dashboard-data", json={"name": "Test1", "value": 123.45, "description": "Test description"})
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Test1"
    assert data["value"] == 123.45
    assert data["description"] == "Test description"
    assert "id" in data

@pytest.mark.asyncio
async def test_create_bulk_dashboard_data():
    bulk_data = [
        {"name": "Bulk1", "value": 10.0, "description": "Bulk desc 1"},
        {"name": "Bulk2", "value": 20.0, "description": "Bulk desc 2"}
    ]
    transport = ASGITransport(app=app)
    async with HttpxAsyncClient(transport=transport, base_url="http://testserver") as client:
        response = await client.post("/dashboard-data/bulk", json=bulk_data)
    assert response.status_code == 200
    result = response.json()
    assert result["inserted"] == 2

@pytest.mark.asyncio
async def test_read_dashboard_data():
    transport = ASGITransport(app=app)
    async with HttpxAsyncClient(transport=transport, base_url="http://testserver") as client:
        response = await client.get("/dashboard-data")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)

@pytest.mark.asyncio
async def test_predict_zakat():
    transport = ASGITransport(app=app)
    async with HttpxAsyncClient(transport=transport, base_url="http://testserver") as client:
        response = await client.post("/predict-zakat", json={"total_assets": 10000, "crypto_value": 5000})
    assert response.status_code == 200
    data = response.json()
    assert "zakat_prediction" in data
    assert isinstance(data["zakat_prediction"], float)

@pytest.mark.asyncio
async def test_classify_intent():
    test_cases = [
        ("I want to withdraw funds", "Withdraw"),
        ("Please stake my tokens", "Stake"),
        ("How much zakat do I owe?", "Zakat"),
        ("Just a general question", "General Inquiry"),
    ]
    transport = ASGITransport(app=app)
    async with HttpxAsyncClient(transport=transport, base_url="http://testserver") as client:
        for message, expected_intent in test_cases:
            response = await client.post("/classify-intent", json={"message": message})
            assert response.status_code == 200
            data = response.json()
            assert data["intent"] == expected_intent

@pytest.mark.asyncio
async def test_predict_ci_risk():
    test_cases = [
        (150, 0.4, "High Risk"),
        (30, 0.9, "Low Risk"),
        (75, 0.6, "Medium Risk"),
    ]
    transport = ASGITransport(app=app)
    async with HttpxAsyncClient(transport=transport, base_url="http://testserver") as client:
        for code_diff_size, test_coverage, expected_risk in test_cases:
            response = await client.post("/predict-risk", json={"code_diff_size": code_diff_size, "test_coverage": test_coverage})
            assert response.status_code == 200
            data = response.json()
            assert data["risk"] == expected_risk

@pytest.mark.asyncio
async def test_detect_fraud():
    logs = [
        {"txn_volume": 1000, "stake_amount": 500},
        {"txn_volume": 2000, "stake_amount": 1500},
    ]
    transport = ASGITransport(app=app)
    async with HttpxAsyncClient(transport=transport, base_url="http://testserver") as client:
        response = await client.post("/detect-fraud", json=logs)
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert all("fraud_flag" in item for item in data)

@pytest.mark.asyncio
async def test_simulate_staking():
    transport = ASGITransport(app=app)
    async with HttpxAsyncClient(transport=transport, base_url="http://testserver") as client:
        response = await client.get("/simulate-staking")
    assert response.status_code == 200
    data = response.json()
    assert "simulated_reward" in data
    assert isinstance(data["simulated_reward"], (int, float))
